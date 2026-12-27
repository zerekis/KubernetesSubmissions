const http = require("node:http");
const fs = require("node:fs");

let counter = 0;
const counterFile = "/app/files/counter.txt";

if (fs.existsSync(counterFile)) {
  counter = Number(fs.readFileSync(counterFile, "utf8"));
}

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/pingpong") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`pong ${counter++}`);
    fs.writeFileSync(counterFile, String(counter));
  }
});

server.listen(3000, "0.0.0.0");
