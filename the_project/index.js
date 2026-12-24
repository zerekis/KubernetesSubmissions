const http = require('node:http');

const port = Number(process.env.PORT) || 3000;

const server = http.createServer((_request, response) => {
  response.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8'
  });

  response.end('<h1>Todo App</h1><p>Todo app server is running</p>\n');
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Server started in port ${port}`);
});
