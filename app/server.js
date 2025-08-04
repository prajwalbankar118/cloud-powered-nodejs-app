const http = require('http');
const port = process.env.PORT || 3000;
const message = process.env.MESSAGE || "Hello from Cloud Powered Node.js App!";

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(message + '\\n');
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
});
