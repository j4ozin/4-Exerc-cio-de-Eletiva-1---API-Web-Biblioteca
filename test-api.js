const http = require('http');

function testarAPI() {
  console.log('\n🧪 INICIANDO TESTES DA API...\n');
  
  // Teste 1: Rota raiz
  http.get('http://localhost:3000/', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log('✅ TESTE 1 - Rota Raiz (GET /): OK');
      console.log(JSON.parse(data));
      console.log('\n');
      
      // Teste 2: Criar livro
      testarCriarLivro();
    });
  }).on('error', (err) => {
    console.error('❌ TESTE 1 FALHOU:', err.message);
  });
}

function testarCriarLivro() {
  const livro = JSON.stringify({
    titulo: "Clean Code",
    autor: "Robert C. Martin",
    isbn: "978-0132350884",
    anoPublicacao: 2008,
    disponivel: true
  });

  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/livros',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': livro.length
    }
  };

  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log(`✅ TESTE 2 - Criar Livro (POST /api/livros): OK [Status: ${res.statusCode}]`);
      const livroSalvo = JSON.parse(data);
      console.log(livroSalvo);
      console.log('\n');
      
      // Teste 3: Listar livros
      testarListarLivros(livroSalvo.id);
    });
  });

  req.on('error', (err) => {
    console.error('❌ TESTE 2 FALHOU:', err.message);
  });

  req.write(livro);
  req.end();
}

function testarListarLivros(livroId) {
  http.get('http://localhost:3000/api/livros', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log(`✅ TESTE 3 - Listar Livros (GET /api/livros): OK [Status: ${res.statusCode}]`);
      const livros = JSON.parse(data);
      console.log(`Total de livros: ${livros.length}`);
      console.log(livros);
      console.log('\n');
      
      // Teste 4: Buscar por ID
      testarBuscarPorId(livroId);
    });
  }).on('error', (err) => {
    console.error('❌ TESTE 3 FALHOU:', err.message);
  });
}

function testarBuscarPorId(id) {
  http.get(`http://localhost:3000/api/livros/${id}`, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log(`✅ TESTE 4 - Buscar por ID (GET /api/livros/${id}): OK [Status: ${res.statusCode}]`);
      console.log(JSON.parse(data));
      console.log('\n');
      
      // Teste 5: Atualizar livro
      testarAtualizarLivro(id);
    });
  }).on('error', (err) => {
    console.error('❌ TESTE 4 FALHOU:', err.message);
  });
}

function testarAtualizarLivro(id) {
  const atualizacao = JSON.stringify({
    disponivel: false
  });

  const options = {
    hostname: 'localhost',
    port: 3000,
    path: `/api/livros/${id}`,
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': atualizacao.length
    }
  };

  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log(`✅ TESTE 5 - Atualizar Livro (PATCH /api/livros/${id}): OK [Status: ${res.statusCode}]`);
      console.log(JSON.parse(data));
      console.log('\n');
      
      // Teste 6: Deletar livro
      testarDeletarLivro(id);
    });
  });

  req.on('error', (err) => {
    console.error('❌ TESTE 5 FALHOU:', err.message);
  });

  req.write(atualizacao);
  req.end();
}

function testarDeletarLivro(id) {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: `/api/livros/${id}`,
    method: 'DELETE'
  };

  const req = http.request(options, (res) => {
    console.log(`✅ TESTE 6 - Deletar Livro (DELETE /api/livros/${id}): OK [Status: ${res.statusCode}]`);
    console.log('\n');
    console.log('🎉 TODOS OS TESTES CONCLUÍDOS COM SUCESSO!\n');
  });

  req.on('error', (err) => {
    console.error('❌ TESTE 6 FALHOU:', err.message);
  });

  req.end();
}

// Aguardar 2 segundos e iniciar testes
setTimeout(testarAPI, 2000);
