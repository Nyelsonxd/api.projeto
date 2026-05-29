# 🎉 Bem-vindo ao Gerenciador de Alunos!

**Versão 1.0.0** | Desenvolvido com Python + FastAPI

---

## ⚡ Começando em 3 passos

### Passo 1: Abrir Terminal
Navegue até a pasta do projeto

### Passo 2: Instalar Dependências (primeira vez)
```bash
pip install -r requirements.txt
```

### Passo 3: Iniciar a Aplicação

**Windows (Mais Fácil):**
```bash
run.bat
```

**Windows (Manual):**
```bash
uvicorn main:app --reload --port 8000
```

**macOS/Linux (Mais Fácil):**
```bash
bash run.sh
```

**macOS/Linux (Manual):**
```bash
uvicorn main:app --reload --port 8000
```

Pronto! A aplicação está rodando em: **http://localhost:8000**

---

## 🎯 Funcionalidades

✅ Cadastro de alunos com validação completa
✅ Listagem responsiva em tabela moderna
✅ Busca e filtros de alunos
✅ Edição de dados em modal intuitivo
✅ Exclusão com confirmação
✅ Interface responsiva (Mobile, Tablet, Desktop)
✅ Banco de dados em JSON (sem configuração extra)
✅ API REST documentada automaticamente

---

## 📱 Interface Web

Acesse em seu navegador:
- **Principal**: http://localhost:8000
- **API Docs (Swagger)**: http://localhost:8000/docs
- **API Docs (ReDoc)**: http://localhost:8000/redoc

---

## 📚 Documentação

📖 **README.md** - Documentação completa e detalhada
⚡ **INSTRUÇÕES_RÁPIDAS.md** - Guia rápido de uso
🏗️ **ESTRUTURA.md** - Arquitetura e componentes

---

## 🔧 Tecnologias Utilizadas

| Componente | Tecnologia |
|-----------|-----------|
| **Backend** | Python 3.8+ |
| **Framework** | FastAPI 0.104.1 |
| **Servidor** | Uvicorn 0.24.0 |
| **Validação** | Pydantic 2.5.0 |
| **Frontend** | HTML5 + CSS3 + JavaScript |
| **Styling** | Bootstrap 5 |
| **Banco** | Arquivo JSON |

---

## 🚀 Primeiros Testes

### 1. Criar um Aluno
```bash
curl -X POST http://localhost:8000/alunos \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "matricula": "2024001",
    "curso": "Engenharia de Software",
    "turno": "Manhã"
  }'
```

### 2. Listar Alunos
```bash
curl http://localhost:8000/alunos
```

### 3. Acessar via Navegador
Abra: http://localhost:8000 e comece a usar!

---

## 📦 Conteúdo do Projeto

```
api.projeto/
├── main.py                 # Backend da aplicação
├── requirements.txt        # Dependências Python
├── README.md              # Documentação completa
├── INSTRUÇÕES_RÁPIDAS.md  # Guia rápido
├── ESTRUTURA.md           # Documentação técnica
├── database/              # Banco de dados
│   └── alunos.json
├── templates/             # HTML
│   └── index.html
└── static/                # CSS e JavaScript
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

---

## ✨ Recursos Principais

### 🎨 Interface Moderna
- Design limpo e profissional
- Bootstrap 5 responsivo
- Animações suaves

### 📊 Tabela Interativa
- Visualização clara dos dados
- Botões de ação (Editar/Deletar)
- Busca integrada

### 🔐 Validação Robusta
- Matrícula única garantida
- Campos obrigatórios
- Tratamento de erros

### 💾 Persistência Automática
- Banco de dados JSON
- Criação automática de arquivos
- Sem configuração necessária

---

## 🛠️ Requisitos do Sistema

- Python 3.8 ou superior
- pip (gerenciador de pacotes)
- Navegador web moderno
- ~50 MB de espaço em disco

---

## 📞 Dicas de Uso

1. **Primeira execução**: O arquivo `database/alunos.json` será criado automaticamente
2. **Pesquisa**: Use o campo de busca para filtrar por nome
3. **Edição**: Clique em "Editar" para modificar informações
4. **Exclusão**: Confirme antes de deletar (não pode desfazer)
5. **API**: Use http://localhost:8000/docs para testar endpoints

---

## 🐛 Se Algo Não Funcionar

1. **Verifique se as dependências foram instaladas**
   ```bash
   pip install -r requirements.txt
   ```

2. **Confira se a porta 8000 está disponível**
   ```bash
   netstat -an | findstr 8000  # Windows
   lsof -i :8000              # macOS/Linux
   ```

3. **Consulte a documentação completa em README.md**

4. **Verifique a documentação técnica em ESTRUTURA.md**

---

## 🎓 Aprendendo FastAPI

Este projeto é um ótimo exemplo para aprender:
- ✅ Como criar APIs REST com FastAPI
- ✅ Validação de dados com Pydantic
- ✅ Persistência em JSON
- ✅ Integração Frontend-Backend
- ✅ Bootstrap 5 responsivo
- ✅ JavaScript assíncrono

---

## 📈 Próximas Melhorias Possíveis

- Adicionar banco de dados relacional (PostgreSQL/MySQL)
- Autenticação de usuários
- Relatórios em PDF
- Export/Import de dados
- Paginação avançada
- Dark mode

---

## 📜 Licença e Termos

Este projeto é fornecido como está, livre para uso e modificação.
Desenvolvido como exemplo educacional.

---

## 🎉 Bom Uso!

Aproveite o sistema e divirta-se explorando as funcionalidades!

**Para dúvidas, consulte:**
- 📖 README.md
- ⚡ INSTRUÇÕES_RÁPIDAS.md
- 🏗️ ESTRUTURA.md

---

**Desenvolvido com ❤️ usando Python e FastAPI**

v1.0.0 | 2024
