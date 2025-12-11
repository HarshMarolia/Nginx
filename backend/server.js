const http = require("http");

const PORT = 3000;
const id = process.env.INSTANCE_ID || "unknown";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <h1>Hello from Backend ${id}</h1>
    <p>This response came from container instance: ${id}</p>
  `);
});

server.listen(PORT, () => {
  console.log(`Backend ${id} running on port ${PORT}`);
});
