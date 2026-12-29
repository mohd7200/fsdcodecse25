// Experiment 3: Basic HTTP server using http.createServer()
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Powered-By': 'Node.js'
  });
  res.end('Hello World');
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
