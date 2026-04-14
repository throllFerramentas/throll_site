# Multi-stage build para otimizar a imagem final
FROM node:20-alpine AS builder

# Define o diretório de trabalho
WORKDIR /app

# Copia arquivos de dependências
COPY package.json package-lock.json ./

# Instala as dependências
RUN npm ci --legacy-peer-deps

# Copia o resto dos arquivos
COPY . .

# Build da aplicação
RUN npm run build

# Imagem final - apenas para servir os arquivos
FROM node:20-alpine

WORKDIR /app

# Instala serve globalmente
RUN npm install -g serve

# Copia apenas os arquivos buildados da etapa anterior
COPY --from=builder /app/dist ./dist

# Expõe a porta 14000
EXPOSE 14000

# Inicia o servidor
CMD ["serve", "-s", "dist", "-l", "14000"]