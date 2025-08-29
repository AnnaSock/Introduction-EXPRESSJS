import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

// Permet de calculer __dirname avec ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Définir le moteur de rendu et le dossier views
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Exemple de données
const users = [
  { id: 1, name: "Anna" },
  { id: 2, name: "Sophie" },
  { id: 3, name: "Moussa" }
];

// Route des utilisateurs
app.get("/users", (req, res) => {
  res.render("users", { users }); // envoie users.ejs avec les données
});

app.listen(port, () => {
  console.log(`Serveur lancé sur http://localhost:${port}/users`);
});
