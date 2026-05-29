from fastapi import FastAPI, HTTPException, status
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field
import json
import os
from pathlib import Path
from typing import List, Optional

# Inicializar FastAPI
app = FastAPI(title="Gerenciador de Alunos", version="1.0.0")

# Configurar diretórios
BASE_DIR = Path(__file__).parent
DB_DIR = BASE_DIR / "database"
DB_FILE = DB_DIR / "alunos.json"

# Criar diretório de banco de dados se não existir
DB_DIR.mkdir(exist_ok=True)

# Montar arquivos estáticos
app.mount("/static", StaticFiles(directory=str(BASE_DIR / "static")), name="static")


# Modelo Pydantic para Aluno
class Aluno(BaseModel):
    nome: str = Field(..., min_length=1, max_length=100, description="Nome do aluno")
    matricula: str = Field(..., min_length=1, max_length=20, description="Matrícula única do aluno")
    curso: str = Field(..., min_length=1, max_length=100, description="Nome do curso")
    turno: str = Field(..., description="Turno: Manhã, Tarde ou Noite")

    class Config:
        json_schema_extra = {
            "example": {
                "nome": "João Silva",
                "matricula": "2024001",
                "curso": "Engenharia de Software",
                "turno": "Manhã"
            }
        }


# Funções auxiliares para gerenciar dados
def inicializar_banco():
    """Cria o arquivo JSON se não existir."""
    if not DB_FILE.exists():
        with open(DB_FILE, 'w', encoding='utf-8') as f:
            json.dump([], f, ensure_ascii=False, indent=2)


def carregar_alunos() -> List[dict]:
    """Carrega todos os alunos do arquivo JSON."""
    inicializar_banco()
    try:
        with open(DB_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    except (json.JSONDecodeError, FileNotFoundError):
        return []


def salvar_alunos(alunos: List[dict]):
    """Salva a lista de alunos no arquivo JSON."""
    with open(DB_FILE, 'w', encoding='utf-8') as f:
        json.dump(alunos, f, ensure_ascii=False, indent=2)


def validar_matricula_unica(matricula: str, excluir_atual: Optional[str] = None) -> bool:
    """Verifica se a matrícula é única no banco de dados."""
    alunos = carregar_alunos()
    for aluno in alunos:
        if aluno['matricula'] == matricula and aluno['matricula'] != excluir_atual:
            return False
    return True


def encontrar_aluno_por_matricula(matricula: str) -> Optional[dict]:
    """Encontra um aluno pela matrícula."""
    alunos = carregar_alunos()
    for aluno in alunos:
        if aluno['matricula'] == matricula:
            return aluno
    return None


# Endpoints da API

@app.get("/")
async def serve_index():
    """Serve a página principal da aplicação."""
    return FileResponse(str(BASE_DIR / "templates" / "index.html"))


@app.get("/alunos", tags=["Alunos"])
async def listar_alunos(nome: Optional[str] = None, matricula: Optional[str] = None):
    """
    Lista todos os alunos com filtros opcionais.
    
    Query Parameters:
    - nome: Filtrar por nome (busca parcial)
    - matricula: Filtrar por matrícula (busca exata)
    """
    alunos = carregar_alunos()
    
    # Aplicar filtros se fornecidos
    if nome:
        alunos = [a for a in alunos if nome.lower() in a['nome'].lower()]
    
    if matricula:
        alunos = [a for a in alunos if a['matricula'] == matricula]
    
    return {
        "total": len(alunos),
        "alunos": alunos
    }


@app.get("/alunos/{matricula}", tags=["Alunos"])
async def obter_aluno(matricula: str):
    """Obtém um aluno específico pela matrícula."""
    aluno = encontrar_aluno_por_matricula(matricula)
    
    if not aluno:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Aluno com matrícula '{matricula}' não encontrado"
        )
    
    return aluno


@app.post("/alunos", status_code=status.HTTP_201_CREATED, tags=["Alunos"])
async def criar_aluno(aluno: Aluno):
    """Cria um novo aluno no sistema."""
    
    # Validar se a matrícula é única
    if not validar_matricula_unica(aluno.matricula):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Matrícula '{aluno.matricula}' já existe no sistema"
        )
    
    # Validar turno
    turnos_validos = ["Manhã", "Tarde", "Noite"]
    if aluno.turno not in turnos_validos:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Turno inválido. Deve ser um de: {', '.join(turnos_validos)}"
        )
    
    # Adicionar aluno à lista
    alunos = carregar_alunos()
    novo_aluno = aluno.dict()
    alunos.append(novo_aluno)
    
    # Salvar no arquivo
    salvar_alunos(alunos)
    
    return {
        "mensagem": "Aluno cadastrado com sucesso",
        "aluno": novo_aluno
    }


@app.put("/alunos/{matricula}", tags=["Alunos"])
async def atualizar_aluno(matricula: str, aluno_atualizado: Aluno):
    """Atualiza os dados de um aluno existente."""
    
    # Encontrar aluno original
    alunos = carregar_alunos()
    aluno_original = None
    indice = None
    
    for idx, a in enumerate(alunos):
        if a['matricula'] == matricula:
            aluno_original = a
            indice = idx
            break
    
    if aluno_original is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Aluno com matrícula '{matricula}' não encontrado"
        )
    
    # Validar nova matrícula se foi alterada
    if aluno_atualizado.matricula != matricula:
        if not validar_matricula_unica(aluno_atualizado.matricula, excluir_atual=matricula):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Matrícula '{aluno_atualizado.matricula}' já existe no sistema"
            )
    
    # Validar turno
    turnos_validos = ["Manhã", "Tarde", "Noite"]
    if aluno_atualizado.turno not in turnos_validos:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Turno inválido. Deve ser um de: {', '.join(turnos_validos)}"
        )
    
    # Atualizar dados
    alunos[indice] = aluno_atualizado.dict()
    salvar_alunos(alunos)
    
    return {
        "mensagem": "Aluno atualizado com sucesso",
        "aluno": alunos[indice]
    }


@app.delete("/alunos/{matricula}", status_code=status.HTTP_200_OK, tags=["Alunos"])
async def deletar_aluno(matricula: str):
    """Deleta um aluno do sistema."""
    
    alunos = carregar_alunos()
    aluno_encontrado = None
    indice = None
    
    for idx, a in enumerate(alunos):
        if a['matricula'] == matricula:
            aluno_encontrado = a
            indice = idx
            break
    
    if aluno_encontrado is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Aluno com matrícula '{matricula}' não encontrado"
        )
    
    # Remover aluno
    alunos.pop(indice)
    salvar_alunos(alunos)
    
    return {
        "mensagem": "Aluno removido com sucesso",
        "aluno": aluno_encontrado
    }


@app.get("/health", tags=["Sistema"])
async def health_check():
    """Verifica o status da aplicação."""
    return {
        "status": "OK",
        "banco_de_dados": DB_FILE.exists()
    }


# Executar aplicação
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
