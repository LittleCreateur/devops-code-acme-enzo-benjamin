const http = require('http');
const url = require('url');

const writeJson = (res, status, data) => {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
};

const server = http.createServer((req, res) => {
  const path = url.parse(req.url).pathname;

  if (path === "/health") {
    writeJson(res, 200, { status: "OK" });
    return;
  }

  // --- TON BLOC VERSION A AJOUTER ICI ---
  if (path === "/version") {
    writeJson(res, 200, {
      version: "1.0.0",
      node: process.version
    });
    return;
  }
  // --------------------------------------

  writeJson(res, 404, { error: "Not Found" });
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
