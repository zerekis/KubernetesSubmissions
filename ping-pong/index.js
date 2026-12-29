const http = require("node:http");

let counter = 0;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/pingpong") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`pong ${counter++}`);
  }

  if (req.method === "GET" && req.url === "/pings") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(String(counter));
  }
});

server.listen(3000, "0.0.0.0");
