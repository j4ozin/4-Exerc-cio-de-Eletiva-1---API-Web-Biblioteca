import express from 'express';
import path from 'path';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (req, res) => {
  res.json({ message: 'API funcionando!' });
});

app.get('/api/test', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Servidor simples rodando na porta ${PORT}`);
  console.log(`🌐 Acesse: http://localhost:${PORT}`);
});

server.on('error', (error: any) => {
  console.error('❌ Erro no servidor:', error);
});

// Verificação ativa
setTimeout(() => {
  console.log('🔍 Servidor ainda ativo após 2 segundos');
}, 2000);
