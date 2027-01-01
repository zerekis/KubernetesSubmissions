const http = require('node:http');
const { Pool } = require('pg');

const port = Number(process.env.PORT);
const host = process.env.HOST;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD
});

const server = http.createServer(async (request, response) => {
  if (request.method === 'GET' && request.url === '/todos') {
    const result = await pool.query('SELECT todo FROM todos ORDER BY id');

    response.writeHead(200, {
      'Content-Type': 'application/json'
    });

    response.end(JSON.stringify(result.rows.map(row => row.todo)));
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
      await pool.query(
        'INSERT INTO todos (todo) VALUES ($1)',
        [todo.trim()]
      );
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

async function start() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS todos (
      id SERIAL PRIMARY KEY,
      todo TEXT NOT NULL
    )
  `);

  server.listen(port, host, () => {
    console.log(`Server started in port ${port}`);
  });
}

start();
