const http = require("node:http");
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.PGHOST,
  port: 5432,
  database: "postgres",
  user: "postgres",
  password: "example",
});

const server = http.createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/pingpong") {
    const result = await pool.query("SELECT COUNT(*) FROM pings");
    const counter = Number(result.rows[0].count);

    await pool.query("INSERT INTO pings DEFAULT VALUES");

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`pong ${counter}`);
  }

  if (req.method === "GET" && req.url === "/pings") {
    const result = await pool.query("SELECT COUNT(*) FROM pings");

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(String(result.rows[0].count));
  }
});

async function start() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS pings (
      id SERIAL PRIMARY KEY
    )
  `);

  server.listen(3000, "0.0.0.0");
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
