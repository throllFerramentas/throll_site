# Script para build da imagem Docker do Throll Ferramentas
# Desabilita o BuildKit para evitar erros de snapshot

Write-Host "🔨 Iniciando build da imagem throll-site..." -ForegroundColor Cyan

# Desabilita o BuildKit
$env:DOCKER_BUILDKIT=0

# Faz o build
docker build -t throll-site .

# Verifica se o build foi bem-sucedido
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build concluído com sucesso!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Para executar o container:" -ForegroundColor Yellow
    Write-Host "  docker run -d -p 14000:14000 --name throll-site throll-site"
    Write-Host ""
    Write-Host "Para parar o container:" -ForegroundColor Yellow
    Write-Host "  docker stop throll-site && docker rm throll-site"
} else {
    Write-Host "❌ Erro no build!" -ForegroundColor Red
    exit 1
}
