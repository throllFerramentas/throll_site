#!/bin/bash

# Script para build da imagem Docker do Throll Ferramentas
# Desabilita o BuildKit para evitar erros de snapshot

echo "🔨 Iniciando build da imagem throll-site..."

# Desabilita o BuildKit
export DOCKER_BUILDKIT=0

# Faz o build
docker build -t throll-site .

# Verifica se o build foi bem-sucedido
if [ $? -eq 0 ]; then
    echo "✅ Build concluído com sucesso!"
    echo ""
    echo "Para executar o container:"
    echo "  docker run -d -p 14000:14000 --name throll-site throll-site"
    echo ""
    echo "Para parar o container:"
    echo "  docker stop throll-site && docker rm throll-site"
else
    echo "❌ Erro no build!"
    exit 1
fi
