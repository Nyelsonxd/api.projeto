# 📚 Estrutura e Documentação do Projeto

## 📁 Arquitetura do Projeto

```
projeto/
│
├── main.py                          # Backend FastAPI - Arquivo principal
├── requirements.txt                 # Dependências Python
├── README.md                        # Documentação completa
├── INSTRUÇÕES_RÁPIDAS.md            # Guia de uso rápido
├── ESTRUTURA.md                     # Este arquivo
│
├── database/
│   └── alunos.json                 # Banco de dados JSON (criado automaticamente)
│
├── templates/
│   └── index.html                  # Página HTML principal (interface web)
│
└── static/
    ├── css/
    │   └── style.css               # Estilos CSS personalizados
    └── js/
        └── script.js               # Lógica JavaScript (API calls, eventos)
```

---

## 🔧 Componentes Principais

### Backend (main.py)

#### Funcionalidades:
- **FastAPI Framework** - Framework web assíncrono moderno
- **Uvicorn Server** - Servidor ASGI de alta performance
- **Pydantic Models** - Validação automática de dados
- **Persistência JSON** - Armazenamento em arquivo JSON com UTF-8

#### Endpoints:
| Método | URL | Descrição |
|--------|-----|----------|
| GET | `/` | Página principal |
| GET | `/alunos` | Listar todos os alunos |
| GET | `/alunos/{matricula}` | Obter aluno específico |
| POST | `/alunos` | Criar novo aluno |
| PUT | `/alunos/{matricula}` | Atualizar aluno |
| DELETE | `/alunos/{matricula}` | Deletar aluno |
| GET | `/health` | Verificar status da API |
| GET | `/docs` | Documentação Swagger |
| GET | `/redoc` | Documentação ReDoc |

#### Modelo de Dados (Pydantic):
```python
class Aluno(BaseModel):
    nome: str                    # 1-100 caracteres
    matricula: str              # 1-20 caracteres, única
    curso: str                  # 1-100 caracteres
    turno: str                  # "Manhã", "Tarde" ou "Noite"
```

#### Funções Principais:
- `inicializar_banco()` - Cria JSON se não existir
- `carregar_alunos()` - Lê dados do arquivo
- `salvar_alunos()` - Escreve dados no arquivo
- `validar_matricula_unica()` - Valida unicidade
- `encontrar_aluno_por_matricula()` - Busca aluno

---

### Frontend (HTML/CSS/JavaScript)

#### index.html
- Layout responsivo com Bootstrap 5
- Tabela de alunos com ações (Editar/Deletar)
- Modal para criar/editar alunos
- Modal de confirmação para deletar
- Campo de pesquisa por nome
- Sistema de alertas visual

#### style.css
- Design moderno e profissional
- Responsivo (Mobile, Tablet, Desktop)
- Animações suaves
- Paleta de cores consistente
- Suporte a temas Bootstrap

#### script.js
- Funções assíncronas para API calls
- Validação de formulários
- Gerenciamento de modais Bootstrap
- Feedback visual com alertas
- Busca e filtros de alunos

---

## 🔄 Fluxo de Dados

### Criar Aluno
```
1. Usuário preenche formulário
2. JavaScript valida dados
3. Envia POST para /alunos
4. FastAPI valida com Pydantic
5. Verifica matrícula única
6. Salva em database/alunos.json
7. Retorna sucesso
8. Interface atualiza tabela
```

### Listar Alunos
```
1. Página carrega
2. JavaScript faz GET /alunos
3. FastAPI lê database/alunos.json
4. Retorna JSON com lista
5. JavaScript renderiza tabela
```

### Editar Aluno
```
1. Usuário clica "Editar"
2. JavaScript faz GET /alunos/{matricula}
3. Preenche formulário com dados
4. Usuário modifica e salva
5. JavaScript faz PUT /alunos/{matricula}
6. FastAPI atualiza e salva
7. Interface atualiza tabela
```

### Deletar Aluno
```
1. Usuário clica "Deletar"
2. Modal pede confirmação
3. Usuário confirma
4. JavaScript faz DELETE /alunos/{matricula}
5. FastAPI remove e salva
6. Interface atualiza tabela
```

---

## 🔒 Segurança e Validação

### Validações do Backend:
- ✅ Tipos de dados (Pydantic)
- ✅ Comprimento de strings
- ✅ Matrícula única
- ✅ Turnos válidos
- ✅ Tratamento de erros HTTP
- ✅ Status codes apropriados

### Validações do Frontend:
- ✅ Campos obrigatórios
- ✅ Feedback visual
- ✅ Confirmação para deletar
- ✅ Mensagens de erro

---

## 📊 Formato do Banco de Dados (alunos.json)

```json
[
  {
    "nome": "João Silva",
    "matricula": "2024001",
    "curso": "Engenharia de Software",
    "turno": "Manhã"
  },
  {
    "nome": "Maria Santos",
    "matricula": "2024002",
    "curso": "Administração",
    "turno": "Tarde"
  },
  {
    "nome": "Pedro Oliveira",
    "matricula": "2024003",
    "curso": "Contabilidade",
    "turno": "Noite"
  }
]
```

---

## 🚀 Performance e Otimizações

### Backend:
- Uvicorn assíncrono (alta concorrência)
- FastAPI otimizado para speed
- Validação em nível de framework
- Cache de arquivos minimal

### Frontend:
- CSS minificado
- JavaScript vanilla (sem dependencies)
- Bootstrap CDN (carregamento rápido)
- Tabela responsiva com scroll

---

## 🔧 Extensões Futuras Possíveis

1. **Banco de Dados Real**
   - PostgreSQL/MySQL em vez de JSON
   - SQLAlchemy ORM

2. **Autenticação**
   - JWT tokens
   - Roles de usuário

3. **Funcionalidades Avançadas**
   - Relatórios em PDF
   - Export para Excel
   - Backup automático

4. **Melhorias UI/UX**
   - Dark mode
   - Paginação
   - Ordenação de colunas
   - Filtros avançados

5. **API Enhancements**
   - Rate limiting
   - Logging detalhado
   - Middleware CORS

---

## 📦 Dependências

```
fastapi==0.104.1        # Framework web
uvicorn==0.24.0         # Servidor ASGI
pydantic==2.5.0         # Validação de dados
python-multipart==0.0.6 # Suporte a formulários
```

---

## 🧪 Testando a Aplicação

### 1. Teste Manual via Interface
- Acesse http://localhost:8000
- Crie, edite e delete alunos
- Teste a pesquisa

### 2. Teste via API (Swagger)
- Acesse http://localhost:8000/docs
- Use a interface interativa para testar endpoints

### 3. Teste via cURL
```bash
# Listar todos
curl http://localhost:8000/alunos

# Criar
curl -X POST http://localhost:8000/alunos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Test","matricula":"9999","curso":"Test","turno":"Manhã"}'
```

---

## 📝 Notas de Implementação

### Por que JSON em vez de banco relacional?
- Requisito do projeto
- Simplicidade para aplicação pequena
- Fácil backup e compartilhamento
- Zero configuração necessária

### Por que Bootstrap 5?
- Framework CSS popular
- Componentes prontos
- Responsivo por padrão
- Ótimo suporte

### Por que FastAPI?
- Modern Python framework
- Type hints nativos
- Documentação automática
- Excelente performance

---

## 🆘 Troubleshooting Comum

### Problema: "Porta 8000 já em uso"
**Solução**: Mudar porta em main.py

### Problema: "Arquivo alunos.json corrompido"
**Solução**: Delete e recrie (app recria automaticamente)

### Problema: "Frontend não carrega dados"
**Solução**: Verifique console do navegador (F12) para erros

### Problema: "Erro de validação de matricula"
**Solução**: Verificar se matricula já existe

---

## 📞 Contato e Suporte

Para dúvidas ou sugestões sobre o projeto, consulte:
- README.md - Documentação completa
- INSTRUÇÕES_RÁPIDAS.md - Guia de uso

---

**Desenvolvido com ❤️ usando Python e FastAPI**

Versão 1.0.0 | 2024
