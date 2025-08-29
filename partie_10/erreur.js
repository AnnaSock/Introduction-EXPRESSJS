import express from "express";

const app = express();
const port = 3000;

// Exemple de routes normales
app.get("/", (req, res) => {
  res.send("Page d'accueil 😎");
});

app.get("/hello/:name", (req, res) => {
  res.send(`Hello ${req.params.name} !`);
});

// Route pour provoquer volontairement une erreur
app.get("/error", (req, res) => {
  throw new Error("Oups ! Erreur test");
});

// Middleware 404 (page non trouvée)
app.use((req, res) => {
  res.status(404).send("Page non trouvée 😢");
});

// Middleware global d’erreur
app.use((err, req, res, next) => {
  console.error(err.stack); // affiche l’erreur dans la console
  res.status(500).send("Erreur serveur ⚡");
});

// Lancer le serveur
app.listen(port, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${port}`);
});
