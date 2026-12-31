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
    http.get("http://ping-pong-svc:2345/pings", (response) => {
      let counter = "";

      response.on("data", (chunk) => counter += chunk);

      response.on("end", () => {
        const fileContent = fs.readFileSync("/app/config/information.txt", "utf8");
        res.end(
          `file content: ${fileContent}\n` +
          `env variable: MESSAGE=${process.env.MESSAGE}\n` +
          fs.readFileSync(logFile, "utf8") +
          `Ping / Pongs: ${counter}`
        );
      });
    }).on("error", () => {
      res.writeHead(500);
      res.end("Could not connect to ping-pong");
    });
  });

  server.listen(3000, "0.0.0.0");
}
