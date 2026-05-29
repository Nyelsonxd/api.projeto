@echo off
REM Script para iniciar a aplicação no Windows
REM Gerenciador de Alunos - FastAPI

echo ========================================
echo Gerenciador de Alunos - Iniciando...
echo ========================================
echo.

REM Verificar se o Python está instalado
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Erro: Python não encontrado!
    echo Por favor, instale o Python 3.8+ primeiro.
    pause
    exit /b 1
)

REM Verificar se as dependências estão instaladas
pip show fastapi >nul 2>&1
if errorlevel 1 (
    echo ⚠️  Dependências não encontradas. Instalando...
    pip install -r requirements.txt
)

echo.
echo ✅ Iniciando servidor...
echo.
echo 🌐 Acesse a aplicação em: http://localhost:8000
echo 📖 Documentação em: http://localhost:8000/docs
echo.
echo Pressione CTRL+C para parar o servidor.
echo.

uvicorn main:app --reload --port 8000

pause
