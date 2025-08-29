import express from "express";
import basicRoutes from "./routes/basic.js";

const app = express();
const port = 3000;

// Middleware pour parser les formulaires
app.use(express.urlencoded({ extended: true }));

// Middleware pour parser le JSON
app.use(express.json());

// Utiliser les routes du fichier basic.js
app.use("/", basicRoutes);

// Middleware 404
app.use((req, res) => {
  res.status(404).send("Page non trouvée 😢");
});

// Middleware global d'erreur
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Erreur serveur ⚡");
});

// Lancer le serveur
app.listen(port, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${port}`);
});
