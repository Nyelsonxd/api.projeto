# ⚡ Instruções Rápidas - Gerenciador de Alunos

## 🚀 Iniciar a Aplicação

### ⭐ Forma Mais Fácil (Recomendado)

**Windows:**
```bash
run.bat
```

**macOS/Linux:**
```bash
bash run.sh
```

### Forma Manual

**Windows:**
```bash
uvicorn main:app --reload --port 8000
```

**macOS/Linux:**
```bash
uvicorn main:app --reload --port 8000
```

A aplicação estará disponível em: **http://localhost:8000**

---

## 🌐 Acessar a Interface Web

Abra seu navegador e vá para:
- **Interface Principal**: http://localhost:8000
- **Documentação API (Swagger)**: http://localhost:8000/docs
- **Documentação API (ReDoc)**: http://localhost:8000/redoc

---

## 📋 Funcionalidades Rápidas

### 1. Adicionar Aluno
- Clique no botão "Novo Aluno"
- Preencha: Nome, Matrícula, Curso, Turno
- Clique em "Salvar"

### 2. Buscar Aluno
- Digite o nome no campo de pesquisa
- Clique em "Buscar"

### 3. Editar Aluno
- Clique no botão "Editar" na tabela
- Modifique os dados
- Clique em "Salvar"

### 4. Deletar Aluno
- Clique no botão "Deletar"
- Confirme a exclusão

---

## 🔌 Exemplos de Uso com cURL

### Listar Alunos
```bash
curl http://localhost:8000/alunos
```

### Buscar por Nome
```bash
curl "http://localhost:8000/alunos?nome=João"
```

### Obter um Aluno
```bash
curl http://localhost:8000/alunos/2024001
```

### Criar Aluno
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

### Atualizar Aluno
```bash
curl -X PUT http://localhost:8000/alunos/2024001 \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João da Silva",
    "matricula": "2024001",
    "curso": "Engenharia",
    "turno": "Noite"
  }'
```

### Deletar Aluno
```bash
curl -X DELETE http://localhost:8000/alunos/2024001
```

---

## 📁 Banco de Dados

O banco de dados é armazenado em:
```
database/alunos.json
```

Formato dos dados:
```json
[
  {
    "nome": "João Silva",
    "matricula": "2024001",
    "curso": "Engenharia de Software",
    "turno": "Manhã"
  }
]
```

---

## ⚙️ Configurações

Para mudar a porta padrão (8000), edite o arquivo `main.py`:

```python
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)  # Mude o port aqui
```

---

## 🛑 Parar a Aplicação

Pressione `Ctrl + C` no terminal

---

## 📝 Validações

- ✅ Nome: Obrigatório (1-100 caracteres)
- ✅ Matrícula: Obrigatória, única (1-20 caracteres)
- ✅ Curso: Obrigatório (1-100 caracteres)
- ✅ Turno: Obrigatório (Manhã, Tarde, Noite)

---

## 🔍 Debugging

### Ver logs
O Uvicorn mostra logs no terminal onde a aplicação foi iniciada.

### Limpar dados
Delete ou limpe o arquivo `database/alunos.json` para recomeçar com um banco vazio.

### Testar API
Acesse http://localhost:8000/docs para testar endpoints interativamente.

---

**Desenvolvido com ❤️ usando Python e FastAPI**
