const http = require('node:http');
const fs = require('node:fs/promises');

const port = Number(process.env.PORT) || 3000;

const imageDir = '/app/files/todo-app';
const imagePath = `${imageDir}/image.jpg`;
const markerPath = `${imageDir}/old-image-shown`;
const cacheTime = 10 * 60 * 1000;

async function getImage() {
  await fs.mkdir(imageDir, { recursive: true });

  const file = await fs.stat(imagePath).catch(() => null);

  if (!file || Date.now() - file.mtimeMs > cacheTime) {
    const oldShown = await fs.access(markerPath).then(() => true, () => false);

    if (file && !oldShown) {
      await fs.writeFile(markerPath, '');
    } else {
      const result = await fetch('https://picsum.photos/1200');

      if (!result.ok) throw new Error('Image download failed');

      await fs.writeFile(imagePath, Buffer.from(await result.arrayBuffer()));
      await fs.rm(markerPath, { force: true });
    }
  }

  return fs.readFile(imagePath);
}

const server = http.createServer(async (request, response) => {
  if (request.url === '/image') {
    try {
      const image = await getImage();

      response.writeHead(200, {
        'Content-Type': 'image/jpeg',
        'Cache-Control': 'no-store'
      });

      response.end(image);
    } catch {
      response.writeHead(500);
      response.end('Image unavailable');
    }

    return;
  }

  try {
    const result = await fetch('http://todo-backend-svc:2345/todos');

    const todos = await result.json();

    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8'
    });

    response.end(`
      <div style="text-align: center;">
        <h1>Todo App</h1>
        <p>Todo app server is running</p>
        <img src="/image" alt="Random picture" width="480">
        <p>DevOps with Kubernetes 2026</p>

        <form action="/todos" method="POST">
          <input
            type="text"
            name="todo"
            maxlength="140"
            placeholder="Enter a new todo (max 140 characters)"
            required
          >
          <button type="submit">Send</button>
        </form>

        <h2>Todos</h2>
        <ul>
          ${todos.map(todo => `<li>${todo}</li>`).join('')}
        </ul>
      </div>
    `);
  } catch {
    response.writeHead(502);
    response.end('Todo backend unavailable');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Server started in port ${port}`);
});
