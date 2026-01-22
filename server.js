const http = require('http');
const fs = require('fs');
const path = require('path');

const hostname = 'localhost';
const port = 3000;

const server = http.createServer((req, res) => {
  // Serve the volleyball list app
  if (req.url === '/' || req.url === '/index.html') {
    fs.readFile(path.join(__dirname, 'VolleyballListApp.html'), (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end('File not found');
        return;
      }
      
      res.writeHead(200, {
        'Content-Type': 'text/html',
        'Cache-Control': 'no-cache'
      });
      res.end(data);
    });
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(port, hostname, () => {
  console.log(`🏐 Servidor da Lista de Vôlei rodando em:`);
  console.log(`   Local: http://${hostname}:${port}`);
  console.log(`   Network: http://${hostname}:${port}`);
  console.log(`\nPara acessar no celular:`);
  console.log(`1. Conecte seu celular à mesma rede Wi-Fi`);
  console.log(`2. Abra o navegador e acesse: http://${hostname}:${port}`);
  console.log(`\nPressione CTRL+C para parar o servidor`);
});