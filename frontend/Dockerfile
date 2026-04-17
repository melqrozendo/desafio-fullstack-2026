FROM node:20

WORKDIR /app

# Instala o Angular CLI globalmente para facilitar
# RUN npm install -g @angular/cli

COPY package*.json ./

RUN npm install

# Desativa a pergunta de Analytics do Angular globalmente no container
RUN npx ng analytics disable --global

COPY . .

EXPOSE 3000
# EXPOSE 4200

# Garante que o host seja 0.0.0.0 para aceitar conexões externas ao container
ENV HOST=0.0.0.0

CMD ["npx", "ng", "serve", "--host", "0.0.0.0", "--poll", "2000"]