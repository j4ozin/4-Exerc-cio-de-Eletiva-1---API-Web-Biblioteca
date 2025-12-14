import express from 'express';
import path from 'path';

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, '../public')));

// Mock de dados
let livros = [
  {
    id: 1,
    titulo: "Clean Code",
    autor: "Robert C. Martin",
    isbn: "978-0132350884",
    anoPublicacao: 2008,
    disponivel: true
  }
];

let nextId = 2;

// Rotas
app.get('/', (req, res) => {
  res.json({
    message: 'API Web Biblioteca - Sistema de Gerenciamento de Livros',
    version: '1.0.0 (Test Mode)',
    status: 'OK'
  });
});

app.get('/api/livros', (req, res) => {
  res.json(livros);
});

app.get('/api/livros/:id', (req, res) => {
  const livro = livros.find(l => l.id === parseInt(req.params.id));
  if (livro) {
    res.json(livro);
  } else {
    res.status(404).json({ error: 'Livro não encontrado' });
  }
});

app.post('/api/livros', (req, res) => {
  const { titulo, autor, isbn, anoPublicacao, disponivel } = req.body;
  
  if (!titulo || !autor || !isbn || !anoPublicacao) {
    return res.status(400).json({ error: 'Campos obrigatórios faltando' });
  }
  
  const novoLivro = {
    id: nextId++,
    titulo,
    autor,
    isbn,
    anoPublicacao,
    disponivel: disponivel !== undefined ? disponivel : true
  };
  
  livros.push(novoLivro);
  res.status(201).json(novoLivro);
});

app.patch('/api/livros/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = livros.findIndex(l => l.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Livro não encontrado' });
  }
  
  livros[index] = { ...livros[index], ...req.body, id };
  res.json(livros[index]);
});

app.delete('/api/livros/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = livros.findIndex(l => l.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Livro não encontrado' });
  }
  
  livros.splice(index, 1);
  res.status(204).send();
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor de teste rodando na porta ${PORT}`);
  console.log(`📍 Acesse: http://localhost:${PORT}`);
  console.log(`📖 API REST disponível em: http://localhost:${PORT}/api`);
  console.log(`🖥️  Front-end: http://localhost:${PORT}/index.html`);
});
