const http = require('node:http');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const services = [
  { name: 'Inventario', status: 'Disponible' },
  { name: 'Sincronización', status: 'En pausa' },
  { name: 'Informes', status: 'Disponible' }
];

const page = readFileSync(join(__dirname, 'index.html'));
const server = http.createServer((req, res) => {
  if (req.method !== 'GET') return res.writeHead(405).end();
  if (req.url === '/api/status') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.end(JSON.stringify({ demo: true, services }));
  }
  if (req.url !== '/') return res.writeHead(404).end();
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(page);
});

server.listen(3100, '127.0.0.1');