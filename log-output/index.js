const { randomUUID } = require("node:crypto");
const http = require("node:http");
const fs = require("node:fs");

const logFile = "/app/files/output.txt";

if (process.env.MODE === "writer") {
  const randomString = randomUUID();

  function logOutput() {
    const timestamp = new Date().toISOString();
    const line = `${timestamp}: ${randomString}`;

    fs.appendFileSync(logFile, `${line}\n`);
    console.log(line);
  }

  logOutput();
  setInterval(logOutput, 5000);

} else {
  const server = http.createServer((req, res) => {
    res.end(fs.readFileSync(logFile, "utf8"));
  });

  server.listen(3000, "0.0.0.0");
}
