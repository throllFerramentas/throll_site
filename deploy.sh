#!/bin/bash

# Script de deploy completo para VPS
# Throll Ferramentas

set -e  # Parar em caso de erro

echo "🚀 Iniciando deploy do Throll Ferramentas..."

# Desabilita o BuildKit
export DOCKER_BUILDKIT=0

# Cria a rede se não existir
echo "📡 Verificando rede Docker..."
docker network create throll_network 2>/dev/null || echo "   Rede já existe"

# Para e remove containers antigos
echo "🛑 Parando containers antigos..."
docker-compose down 2>/dev/null || true

# Faz o build
echo "🔨 Fazendo build da aplicação..."
docker-compose build --no-cache

# Sobe o container
echo "🚀 Iniciando container..."
docker-compose up -d

# Aguarda alguns segundos
sleep 3

# Verifica se está rodando
echo ""
echo "✅ Deploy concluído!"
echo ""
echo "📊 Status dos containers:"
docker-compose ps

echo ""
echo "🌐 Acesso:"
echo "   - https://throllferramentas.com.br"
echo "   - http://localhost:14000"
echo ""
echo "📝 Para ver os logs:"
echo "   docker-compose logs -f"
