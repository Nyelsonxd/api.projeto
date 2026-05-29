#!/bin/bash
# Script para iniciar a aplicação no Linux/macOS
# Gerenciador de Alunos - FastAPI

echo "========================================"
echo "Gerenciador de Alunos - Iniciando..."
echo "========================================"
echo ""

# Verificar se o Python está instalado
if ! command -v python3 &> /dev/null; then
    echo "❌ Erro: Python 3 não encontrado!"
    echo "Por favor, instale o Python 3.8+ primeiro."
    exit 1
fi

# Verificar se as dependências estão instaladas
if ! pip3 show fastapi &> /dev/null; then
    echo "⚠️  Dependências não encontradas. Instalando..."
    pip3 install -r requirements.txt
fi

echo ""
echo "✅ Iniciando servidor..."
echo ""
echo "🌐 Acesse a aplicação em: http://localhost:8000"
echo "📖 Documentação em: http://localhost:8000/docs"
echo ""
echo "Pressione CTRL+C para parar o servidor."
echo ""

uvicorn main:app --reload --port 8000
