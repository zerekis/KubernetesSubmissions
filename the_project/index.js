const http = require('node:http');
const fs = require('node:fs/promises');

const port = Number(process.env.PORT);
const host = process.env.HOST;

const imageDir = process.env.IMAGE_DIR;
const imagePath = `${imageDir}/image.jpg`;
const markerPath = `${imageDir}/old-image-shown`;
const cacheTime = Number(process.env.CACHE_TIME_MS);

const imageUrl = process.env.IMAGE_URL;
const todoBackendUrl = process.env.TODO_BACKEND_URL;

async function getImage() {
  await fs.mkdir(imageDir, { recursive: true });

  const file = await fs.stat(imagePath).catch(() => null);

  if (!file || Date.now() - file.mtimeMs > cacheTime) {
    const oldShown = await fs.access(markerPath).then(() => true, () => false);

    if (file && !oldShown) {
      await fs.writeFile(markerPath, '');
    } else {
      const result = await fetch(imageUrl);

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
    const result = await fetch(todoBackendUrl);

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

server.listen(port, host, () => {
  console.log(`Server started in port ${port}`);
});
