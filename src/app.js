const http = require('node:http');

function createServer() {
  return http.createServer((req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ status: 'ok' }));
    }
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('HELLO THIS IS MY CI/CD PIPELINE!\n');
    res.send("HOW ARE YOU");
  });
}

module.exports = { createServer };
