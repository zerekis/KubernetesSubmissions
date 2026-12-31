const http = require('node:http');

const port = Number(process.env.PORT);
const host = process.env.HOST;
const todos = [];

const server = http.createServer(async (request, response) => {
  if (request.method === 'GET' && request.url === '/todos') {
    response.writeHead(200, {
      'Content-Type': 'application/json'
    });

    response.end(JSON.stringify(todos));
    return;
  }

  if (request.method === 'POST' && request.url === '/todos') {
    let body = '';

    for await (const chunk of request) {
      body += chunk;
    }

    const form = new URLSearchParams(body);
    const todo = form.get('todo');

    if (todo && todo.trim()) {
      todos.push(todo.trim());
    }

    response.writeHead(303, {
      'Location': '/todo'
    });

    response.end();
    return;
  }

  response.writeHead(404);
  response.end('Not found');
});

server.listen(port, host, () => {
  console.log(`Server started in port ${port}`);
});
