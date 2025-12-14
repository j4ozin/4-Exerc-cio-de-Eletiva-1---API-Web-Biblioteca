# 📚 API Web Biblioteca

API REST para Sistema de Gerenciamento de Biblioteca desenvolvida com **Node.js**, **TypeScript**, **Express.js** e **TypeORM**.

## 🚀 Tecnologias Utilizadas

- **Node.js** - Ambiente de execução JavaScript
- **TypeScript** - Superset JavaScript com tipagem estática
- **Express.js** - Framework web minimalista
- **TypeORM** - ORM para TypeScript e JavaScript
- **SQLite** - Banco de dados relacional (pode ser substituído por PostgreSQL ou MySQL)

## 📁 Estrutura do Projeto

```
src/
├── controllers/
│   └── LivroController.ts    # Controlador com lógica de negócio
├── entities/
│   └── Livro.ts               # Entidade do banco de dados
├── repositories/
│   └── LivroRepository.ts     # Camada de persistência (DAO)
├── database/
│   └── data-source.ts         # Configuração do TypeORM
├── routes/
│   └── livro.routes.ts        # Definição das rotas REST
├── app.ts                     # Configuração do Express
└── server.ts                  # Inicialização do servidor
```

## 🏗️ Arquitetura

A API foi desenvolvida com uma arquitetura em **duas camadas**:

1. **Controller** - Recebe requisições HTTP, contém toda a lógica de negócio e validações, e chama o Repository
2. **Repository (DAO)** - Responsável exclusivamente pela persistência de dados usando TypeORM

⚠️ **Não há camada de Service** conforme especificado nos requisitos.

## 📊 Modelo de Dados

### Entidade: Livro

| Campo          | Tipo    | Descrição                    |
|----------------|---------|------------------------------|
| id             | number  | Chave primária (auto-gerada) |
| titulo         | string  | Título do livro              |
| autor          | string  | Autor do livro               |
| isbn           | string  | ISBN único                   |
| anoPublicacao  | number  | Ano de publicação            |
| disponivel     | boolean | Disponibilidade do livro     |

## 🔌 Endpoints da API

### Base URL: `http://localhost:3000/api`

| Método | Endpoint           | Descrição                                |
|--------|--------------------|------------------------------------------|
| POST   | `/livros`          | Cadastra um novo livro                   |
| GET    | `/livros`          | Retorna a lista completa de livros       |
| GET    | `/livros/:id`      | Retorna os detalhes de um livro específico |
| PUT    | `/livros/:id`      | Atualiza todas as informações de um livro |
| PATCH  | `/livros/:id`      | Atualiza parte das informações de um livro |
| DELETE | `/livros/:id`      | Remove um livro do sistema               |

## 📝 Exemplos de Requisições

### 1. Criar um novo livro (POST)

```bash
POST http://localhost:3000/api/livros
Content-Type: application/json

{
  "titulo": "Clean Code",
  "autor": "Robert C. Martin",
  "isbn": "978-0132350884",
  "anoPublicacao": 2008,
  "disponivel": true
}
```

**Resposta (201 Created):**
```json
{
  "id": 1,
  "titulo": "Clean Code",
  "autor": "Robert C. Martin",
  "isbn": "978-0132350884",
  "anoPublicacao": 2008,
  "disponivel": true
}
```

### 2. Listar todos os livros (GET)

```bash
GET http://localhost:3000/api/livros
```

**Resposta (200 OK):**
```json
[
  {
    "id": 1,
    "titulo": "Clean Code",
    "autor": "Robert C. Martin",
    "isbn": "978-0132350884",
    "anoPublicacao": 2008,
    "disponivel": true
  }
]
```

### 3. Buscar livro por ID (GET)

```bash
GET http://localhost:3000/api/livros/1
```

**Resposta (200 OK):**
```json
{
  "id": 1,
  "titulo": "Clean Code",
  "autor": "Robert C. Martin",
  "isbn": "978-0132350884",
  "anoPublicacao": 2008,
  "disponivel": true
}
```

### 4. Atualizar livro (PUT/PATCH)

```bash
PATCH http://localhost:3000/api/livros/1
Content-Type: application/json

{
  "disponivel": false
}
```

**Resposta (200 OK):**
```json
{
  "id": 1,
  "titulo": "Clean Code",
  "autor": "Robert C. Martin",
  "isbn": "978-0132350884",
  "anoPublicacao": 2008,
  "disponivel": false
}
```

### 5. Deletar livro (DELETE)

```bash
DELETE http://localhost:3000/api/livros/1
```

**Resposta (204 No Content)**

## ⚙️ Instalação e Execução

### Pré-requisitos

- **Node.js** (versão 16 ou superior)
- **npm** ou **yarn**

### Passo a Passo

1. **Clone ou navegue até o diretório do projeto**

```bash
cd "e:\DEV BOY\Projetos College\Backend\API Web Biblioteca"
```

2. **Instale as dependências**

```bash
npm install
```

3. **Execute o projeto em modo de desenvolvimento**

```bash
npm run dev
```

4. **Para build e execução em produção**

```bash
npm run build
npm start
```

### Scripts Disponíveis

- `npm run dev` - Inicia o servidor em modo de desenvolvimento com hot reload
- `npm run build` - Compila o TypeScript para JavaScript
- `npm start` - Inicia o servidor em produção (requer build)

## 🎯 Validações Implementadas

### Criação de Livro
- ✅ Campos obrigatórios: titulo, autor, isbn, anoPublicacao
- ✅ ISBN deve ser único
- ✅ Ano de publicação entre 1000 e ano atual

### Atualização de Livro
- ✅ Livro deve existir
- ✅ ISBN não pode estar sendo usado por outro livro
- ✅ Validação de ano de publicação

### Códigos HTTP
- `200 OK` - Requisição bem-sucedida
- `201 Created` - Recurso criado com sucesso
- `204 No Content` - Recurso deletado com sucesso
- `400 Bad Request` - Erro de validação
- `404 Not Found` - Recurso não encontrado
- `500 Internal Server Error` - Erro no servidor

## 🗄️ Banco de Dados

Por padrão, o projeto utiliza **SQLite** com o arquivo `database.sqlite` criado automaticamente na raiz do projeto.

### Alterando para PostgreSQL ou MySQL

Edite o arquivo `src/database/data-source.ts`:

**PostgreSQL:**
```typescript
export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'seu_usuario',
  password: 'sua_senha',
  database: 'biblioteca',
  synchronize: true,
  logging: false,
  entities: [Livro],
});
```

**MySQL:**
```typescript
export const AppDataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'seu_usuario',
  password: 'sua_senha',
  database: 'biblioteca',
  synchronize: true,
  logging: false,
  entities: [Livro],
});
```

Não esqueça de instalar o driver correspondente:
```bash
npm install pg        # Para PostgreSQL
npm install mysql2    # Para MySQL
```

## 🧪 Testando a API

### Usando cURL

```bash
# Criar livro
curl -X POST http://localhost:3000/api/livros \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Clean Code","autor":"Robert C. Martin","isbn":"978-0132350884","anoPublicacao":2008}'

# Listar livros
curl http://localhost:3000/api/livros

# Buscar livro por ID
curl http://localhost:3000/api/livros/1

# Atualizar livro
curl -X PATCH http://localhost:3000/api/livros/1 \
  -H "Content-Type: application/json" \
  -d '{"disponivel":false}'

# Deletar livro
curl -X DELETE http://localhost:3000/api/livros/1
```

### Usando Postman ou Insomnia

Importe as requisições usando a base URL `http://localhost:3000/api` e teste os endpoints conforme descrito acima.

## 📄 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Desenvolvimento

Projeto desenvolvido como parte do curso de Backend - Sistema de Gerenciamento de Biblioteca.

---

**Desenvolvido com ❤️ usando Node.js, TypeScript, Express.js e TypeORM**
