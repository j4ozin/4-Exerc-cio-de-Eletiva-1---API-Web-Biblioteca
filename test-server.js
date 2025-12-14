const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'Servidor Express funcionando!' });
});

const server = app.listen(3001, '0.0.0.0', () => {
  console.log('✅ Servidor de teste rodando na porta 3001');
  console.log('Teste: http://localhost:3001');
});

server.on('error', (error) => {
  console.error('❌ Erro:', error);
});
