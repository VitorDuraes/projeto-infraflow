const http = require("http");
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("Ola! Minha pipeline CI/CD com Terraform, Docker e AWS funcionou!\n");
});

server.listen(port, () => {
  console.log(`Server running at: ${port}/`);
});
