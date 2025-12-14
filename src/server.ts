import 'reflect-metadata';
import app from './app';
import { AppDataSource } from './database/data-source';

const PORT = Number(process.env.PORT) || 3000;

// Prevenir processo de fechar inesperadamente
process.on('uncaughtException', (error) => {
  console.error('❌ Erro não capturado:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Promise rejeitada não tratada:', reason);
});

// Inicializar conexão com o banco de dados
AppDataSource.initialize()
  .then(async () => {
    console.log('✅ Banco de dados conectado com sucesso!');
    console.log('📚 Tabelas sincronizadas');

    // Iniciar servidor
    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
      console.log(`📍 Acesse: http://localhost:${PORT}`);
      console.log(`📖 API REST disponível em: http://localhost:${PORT}/api`);
      console.log(`🔍 Servidor escutando em todas as interfaces de rede`);
      
      // Verificação de que o servidor está realmente escutando
      setTimeout(() => {
        console.log('✅ Servidor ainda ativo e pronto para receber requisições!');
      }, 1000);
    });

    server.on('error', (error: any) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`❌ Porta ${PORT} já está em uso!`);
        process.exit(1);
      } else {
        console.error('❌ Erro no servidor:', error);
      }
    });

    server.on('listening', () => {
      console.log('🎧 Servidor em modo listening');
    });
  })
  .catch((error) => {
    console.error('❌ Erro ao conectar ao banco de dados:', error);
    process.exit(1);
  });
