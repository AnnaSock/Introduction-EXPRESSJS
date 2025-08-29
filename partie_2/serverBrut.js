import http from "http";

const server = http.createServer((req, res) => {
  res.end("Hello depuis Node sans Express 🚀");
});

server.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3000");
});