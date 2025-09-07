FROM node:18-alpine

WORKDIR /app

# Instalar dependências de build e runtime para Prisma
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    git \
    openssl \
    openssl-dev \
    libc6-compat

# Copy package files
COPY package*.json ./
COPY prisma ./prisma/

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Build application
RUN npm run build

# Remover dependências de build para reduzir o tamanho da imagem (manter openssl)
RUN apk del python3 make g++ git openssl-dev

EXPOSE 3000

CMD ["npm", "run", "start:dev"]
