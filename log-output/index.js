const { randomUUID } = require("node:crypto");

const randomString = randomUUID();

function logOutput() {
  const timestamp = new Date().toISOString();

  console.log(`${timestamp}: ${randomString}`);
}

logOutput();

setInterval(logOutput, 5000);
