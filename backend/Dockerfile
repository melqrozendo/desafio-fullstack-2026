FROM node:20

WORKDIR /app

# Copia os arquivos de dependências
COPY package*.json ./

RUN npm install

# Copia o restante do código
COPY . .

# Expõe a porta que o NestJS usa
EXPOSE 3001

# O NestJS usa o comando 'start:dev' para habilitar o watch mode
CMD ["npm", "run", "start:dev"]