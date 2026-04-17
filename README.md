# Desafio Fullstack Grupo Parvi
A aplicação consiste em um sistema de gerenciamento de produtos(Veículos), marcas e lojas, focado em performance, tipagem forte e escalabilidade.

![Home Page](https://github.com/melqrozendo/desafio-fullstack-2026/blob/desafio/MELQUISEDEQUE/desafio-img/page-home-open.PNG)

## 🛠 Tech Stack

  * **Backend:** [NestJS](https://nestjs.com/) (Node.js) com TypeScript.
  * **Frontend:** [Angular 17+](https://angular.io/) (Utilizando Signals e Standalone Components).
  * **Banco de Dados:** MySQL 8.0.
  * **ORM:** TypeORM (Padrão Repository).
  * **Containerização:** Docker e Docker Compose.

-----

## 🏛️ Diferenciais Técnicos e Arquitetura

  * **Gerenciamento de Estado com Signals:** No frontend, utiliza-se *Signals* para garantir que o Angular saiba exatamente qual parte do DOM atualizar, otimizando a performance em operações de CRUD.
  * **Validation & DTOs:** Uso de `class-validator` e `class-transformer` no backend para validação rigorosa dos dados de entrada via Data Transfer Objects.
  * **Repository Pattern:** Implementação do padrão de repositório do TypeORM para isolar a lógica de acesso a dados, facilitando a manutenção e testes automatizados.
  * **CORS & Security:** Configuração de Cross-Origin Resource Sharing e middleware de segurança para integração segura entre as camadas.

-----

## 📸 Demonstração (Screenshots)

As imagens detalhadas da interface e evidências do funcionamento do sistema estão disponíveis na pasta:
`./desafio-img`

-----

## 🚀 Como Executar o Projeto

Certifique-se de ter o **Docker** e o **Docker Compose** instalados.

### 1\. Clonar e Configurar

```bash
git clone https://github.com/melqrozendo/desafio-fullstack-2026.git
```

### 2\. Subir o Ambiente

Este comando automatiza a criação das imagens e orquestra o banco de dados, a API e o cliente:

```bash
docker-compose up --build -d
```

### 3\. Sincronização do Banco de Dados

O TypeORM está configurado para gerenciar as entidades e a sincronização com o banco MySQL de forma automática (conforme as configurações do `AppModule`).

### 4\. Acessar a Aplicação

  * **Frontend:** [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000)
  * **Backend API:** [http://localhost:3001](https://www.google.com/search?q=http://localhost:3001)
  * **MySQL (Host):** Porta `3307` (mapeada internamente para `3306`).

-----

## 🧪 Testes e Qualidade

Foram implementados testes unitários para validar o comportamento dos controllers e services. Para executar e verificar a cobertura:
Obs: Uso da ferramenta no VsCode REST Client

![Teste Page](https://github.com/melqrozendo/desafio-fullstack-2026/blob/desafio/MELQUISEDEQUE/desafio-img/teste-nestjs-controller.PNG)

```bash
# Executar dentro da pasta /backend
npx jest produtos.controller.spec.ts --coverage
```

-----

## 📂 Estrutura Simplificada

```text
├── backend/           # API NestJS (Modules, Entities, DTOs, Services)
├── frontend/          # SPA Angular (Signals, Components, Services)
├── desafio-img/       # Pasta com imagens e prints da aplicação
├── docker-compose.yml # Orquestração da infraestrutura Docker
```

-----

## 🛠 Comandos Úteis de Debug

  * **Monitorar Logs:** `docker-compose logs -f`
  * **Reiniciar Containers:** `docker-compose down && docker-compose up -d`
  * **Testar Endpoints:** Utilize a extensão **REST Client** do VS Code nos arquivos `.http` na pasta de módulos.
