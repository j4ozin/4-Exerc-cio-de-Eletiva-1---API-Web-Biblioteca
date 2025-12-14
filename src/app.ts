import express, { Express } from 'express';
import livroRoutes from './routes/livro.routes';
import path from 'path';

const app: Express = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS para permitir requisições do front-end
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, '../public')));

// Rotas
app.use('/api', livroRoutes);

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    message: 'API Web Biblioteca - Sistema de Gerenciamento de Livros',
    version: '1.0.0',
    endpoints: {
      'POST /api/livros': 'Cadastra um novo livro',
      'GET /api/livros': 'Retorna a lista completa de livros',
      'GET /api/livros/:id': 'Retorna os detalhes de um livro específico',
      'PUT /api/livros/:id': 'Atualiza todas as informações de um livro',
      'PATCH /api/livros/:id': 'Atualiza parte das informações de um livro',
      'DELETE /api/livros/:id': 'Remove um livro do sistema',
    },
  });
});

export default app;
