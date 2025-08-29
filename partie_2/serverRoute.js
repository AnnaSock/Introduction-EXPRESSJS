import http from "http";

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Hello depuis Node sans Express");
  } else if (req.url === "/about") {
    res.end("Bienvenue sur la page À propos (sans Express)");
  } else {
    res.end("Page non trouvée 😢");
  }
});

server.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3000");
});