import express from "express";
import fs from "fs";

const app = express();
const port = 3000;

// Middleware pour servir les fichiers statiques
// Ici le chemin doit être correct par rapport à la racine du projet
app.use(express.static("partie_5/public"));

// Middleware pour parser le corps des requêtes POST
app.use(express.urlencoded({ extended: true }));

// Route GET pour afficher le formulaire (optionnel)
app.get("/contact", (req, res) => {
  res.sendFile("contact.html", { root: "partie_5/public" }); // si tu as un fichier contact.html
});

// Route POST pour recevoir les messages du formulaire
app.post("/contact", (req, res) => {
  const message = req.body.message || "Aucun message";

  // Ajouter le message dans messages.txt
  fs.appendFile("partie_6/messages.txt", message + "\n", (err) => {
    if (err) {
      console.error("Erreur lors de l'écriture du fichier :", err);
      return res.status(500).send("Erreur serveur");
    }
    res.send(`✅ Message reçu et enregistré : ${message}`);
  });
});



// Démarrage du serveur
app.listen(port, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${port}`);
  console.log(`📄 Accédez à votre fichier HTML: http://localhost:${port}/index.html`);
  console.log(`📄 Accédez à votre formulaire contact: http://localhost:${port}/contact`);
});
