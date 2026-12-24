const { randomUUID } = require("node:crypto");
const http = require("node:http");

const randomString = randomUUID();
let timestamp;

function logOutput() {
  timestamp = new Date().toISOString();

  console.log(`${timestamp}: ${randomString}`);
}

logOutput();

setInterval(logOutput, 5000);

const server = http.createServer((req, res) => {
  res.end(`${timestamp}: ${randomString}`);
});

server.listen(3000, "0.0.0.0");
