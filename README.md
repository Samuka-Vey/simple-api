# 🚀 Sistema de Cadastro de Clientes

API RESTful desenvolvida para gerenciamento de clientes, permitindo operações completas de **CRUD** (Create, Read, Update, Delete).

---

## 🧰 Tecnologias utilizadas

- Fastify — framework web para Node.js focado em alta performance
- Prisma — ORM para modelagem e acesso ao banco de dados
- MongoDB — banco de dados NoSQL utilizado para armazenar os dados

---

## 🏗️ Arquitetura

O projeto segue uma organização baseada em conceitos do **MVC**, com separação de responsabilidades:

- **Controller** → responsável por lidar com as requisições HTTP e respostas
- **Service** → contém a lógica de negócio da aplicação
- **Model** → representado pelo schema do Prisma e acesso aos dados

Essa divisão facilita manutenção, escalabilidade e legibilidade do código.

---

## ⚙️ Instalação e execução

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd api-simple_register
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure o banco de dados

Crie um arquivo `.env` na raiz do projeto e adicione a string de conexão do
MongoDB:

```MONGODB_URL=mongodb://localhost:27017/seu_banco_de_dados

```

### 4. Execute o generador do Prisma

```bash
    npx prisma generate
```

### 5. Inicie o servidor

```bash
npm run dev
```
