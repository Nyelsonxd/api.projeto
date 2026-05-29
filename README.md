# 📚 Gerenciador de Alunos - Sistema de Cadastro

Sistema web completo para gerenciamento de alunos com operações CRUD (Criar, Ler, Atualizar, Deletar).

## 🎯 Funcionalidades

- ✅ **Cadastrar Alunos** - Adicionar novos alunos ao sistema
- ✅ **Listar Alunos** - Visualizar todos os alunos em tabela responsiva
- ✅ **Pesquisar Alunos** - Buscar por nome ou matrícula
- ✅ **Editar Cadastro** - Atualizar informações de alunos
- ✅ **Excluir Cadastro** - Remover alunos com confirmação
- ✅ **Validação de Dados** - Matrícula única e dados obrigatórios
- ✅ **Interface Responsiva** - Funciona em desktop, tablet e mobile

## 🛠 Tecnologias Utilizadas

| Componente | Tecnologia |
|-----------|-----------|
| **Backend** | Python + FastAPI |
| **Banco de Dados** | Arquivo JSON |
| **Frontend** | HTML5 + CSS3 + JavaScript (Vanilla) |
| **Framework CSS** | Bootstrap 5 |
| **API** | REST com Pydantic |

## 📋 Pré-requisitos

- **Python 3.8+** instalado no seu sistema
- **pip** (gerenciador de pacotes Python)
- Navegador web moderno

## 🚀 Instalação e Execução

### Passo 1: Clonar ou baixar o projeto

```bash
cd /caminho/para/o/projeto
```

### Passo 2: Criar ambiente virtual (recomendado)

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### Passo 3: Instalar dependências

```bash
pip install -r requirements.txt
```

### Passo 4: Executar a aplicação

#### ⭐ Forma Mais Fácil (Recomendado)

**Windows:**
```bash
run.bat
```

**macOS/Linux:**
```bash
bash run.sh
```

#### Forma Manual

```bash
uvicorn main:app --reload --port 8000
```

A aplicação estará disponível em: **http://localhost:8000**

## 📁 Estrutura do Projeto

```
projeto/
│
├── main.py                          # Backend FastAPI
├── requirements.txt                 # Dependências Python
├── README.md                        # Este arquivo
│
├── database/
│   └── alunos.json                 # Banco de dados (criado automaticamente)
│
├── templates/
│   └── index.html                  # Página principal (HTML)
│
└── static/
    ├── css/
    │   └── style.css               # Estilos CSS personalizados
    └── js/
        └── script.js               # Lógica JavaScript do frontend
```

## 📊 Estrutura de Dados - Aluno

```json
{
  "nome": "João Silva",
  "matricula": "2024001",
  "curso": "Engenharia de Software",
  "turno": "Manhã"
}
```

## 🔌 Endpoints da API

### Listar todos os alunos
```
GET /alunos
```

**Query Parameters (opcionais):**
- `nome`: Filtrar por nome (busca parcial)
- `matricula`: Filtrar por matrícula (busca exata)

**Exemplo:**
```bash
curl http://localhost:8000/alunos?nome=João
```

### Obter um aluno específico
```
GET /alunos/{matricula}
```

**Exemplo:**
```bash
curl http://localhost:8000/alunos/2024001
```

### Criar novo aluno
```
POST /alunos
Content-Type: application/json

{
  "nome": "Maria Santos",
  "matricula": "2024002",
  "curso": "Administração",
  "turno": "Tarde"
}
```

**Exemplo com curl:**
```bash
curl -X POST http://localhost:8000/alunos \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Maria Santos",
    "matricula": "2024002",
    "curso": "Administração",
    "turno": "Tarde"
  }'
```

### Atualizar aluno
```
PUT /alunos/{matricula}
Content-Type: application/json

{
  "nome": "Maria Santos Atualizado",
  "matricula": "2024002",
  "curso": "Administração",
  "turno": "Noite"
}
```

### Deletar aluno
```
DELETE /alunos/{matricula}
```

**Exemplo:**
```bash
curl -X DELETE http://localhost:8000/alunos/2024001
```

### Health Check
```
GET /health
```

## ✨ Recursos Principais

### Frontend
- 🎨 **Interface moderna e intuitiva** com Bootstrap 5
- 📱 **Design responsivo** para todos os dispositivos
- 🔍 **Barra de pesquisa** integrada
- ⚡ **Validação em tempo real** de formulários
- 🎯 **Modais amigáveis** para CRUD
- 📢 **Alertas visuais** para feedback do usuário
- 🎨 **Animações suaves** e transições

### Backend
- ✅ **Validação Pydantic** de dados
- 🔒 **Tratamento de erros** robusto
- 💾 **Persistência em JSON** com codificação UTF-8
- 🆔 **Matrícula única** garantida
- 📚 **Documentação automática** (Swagger/OpenAPI)
- 🚀 **Performance otimizada**

## 🔍 Documentação Interativa

Acesse a documentação automática em:
```
http://localhost:8000/docs
```

Ou versão alternativa em:
```
http://localhost:8000/redoc
```

## 📝 Validações

### Campos Obrigatórios
- **Nome**: 1-100 caracteres
- **Matrícula**: 1-20 caracteres (única)
- **Curso**: 1-100 caracteres
- **Turno**: Deve ser "Manhã", "Tarde" ou "Noite"

### Regras de Negócio
- ✅ Matrícula deve ser única no sistema
- ✅ Todos os campos são obrigatórios
- ✅ O banco de dados é criado automaticamente
- ✅ Dados persistem em arquivo JSON

## 🐛 Tratamento de Erros

| Erro | Status | Mensagem |
|------|--------|----------|
| Matrícula duplicada | 400 | "Matrícula já existe no sistema" |
| Aluno não encontrado | 404 | "Aluno não encontrado" |
| Turno inválido | 400 | "Turno inválido" |
| Dados inválidos | 422 | Detalhes de validação |

## 🛑 Parar a Aplicação

Pressione `Ctrl + C` no terminal onde a aplicação está rodando.

## 📦 Dependências

- **fastapi==0.104.1** - Framework web
- **uvicorn==0.24.0** - Servidor ASGI
- **pydantic==2.5.0** - Validação de dados
- **python-multipart==0.0.6** - Suporte a formulários

## 💡 Dicas de Uso

### 1. Criar um aluno via interface web
   1. Clique no botão "Novo Aluno"
   2. Preencha os campos obrigatórios
   3. Selecione o turno
   4. Clique em "Salvar"

### 2. Pesquisar alunos
   1. Digite o nome no campo de pesquisa
   2. Clique em "Buscar"
   3. Para voltar à lista completa, clique em "Limpar"

### 3. Editar aluno
   1. Clique no botão "Editar" na linha do aluno
   2. Modifique os dados desejados
   3. Clique em "Salvar"

### 4. Deletar aluno
   1. Clique no botão "Deletar" na linha do aluno
   2. Confirme a exclusão no modal
   3. Aluno será removido

## 🔧 Troubleshooting

### Porta 8000 já está em uso
```bash
# Windows - Usar porta diferente
python main.py --port 8001

# macOS/Linux
python3 main.py --port 8001
```

### Erro de permissão ao salvar JSON
- Verifique permissões da pasta `database/`
- Certifique-se de ter permissão de escrita

### Frontend não carrega
- Limpe o cache do navegador (Ctrl + Shift + Delete)
- Verifique se a API está respondendo em `/health`

## 📞 Suporte

Para relatórios de bugs ou sugestões de melhorias, entre em contato.

## 📄 Licença

Este projeto é fornecido como está, livre para uso e modificação.

---

**Desenvolvido com ❤️ usando Python e FastAPI**

Versão 1.0.0 | 2024
