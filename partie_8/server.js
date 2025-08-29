import express from "express";

import fs from "fs";

const app = express();
const port = 3000;

// Activer parsing JSON
app.use(express.json());

// Route pour tous les utilisateurs
app.get("/api/users", (req, res) => {
  fs.readFile("../db.json", "utf8", (err, data) => {
    if (err) return res.status(500).send("Erreur serveur");
    
    res.json(JSON.parse(data));
  });
});

app.get("/api/users/:id", (req, res) => {
  fs.readFile("../db.json", "utf8", (err, data) => {
    if (err) return res.status(500).send("Erreur serveur");

    const id = Number(req.params.id); // convertir l'id en nombre
    // const id = +req.params.id;
    const db = JSON.parse(data);
    const user = db.users.find(u => u.id === id);

    if (!user) return res.status(404).send("Utilisateur non trouvé");

    res.json(user); // renvoyer l'utilisateur
  });
});

// ici Rest mais pas rest full car on a changer le nom
app.post("/api/add-user", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) return res.status(400).send("Nom et email requis");

  // Lire le fichier db.json
  fs.readFile("../db.json", "utf8", (err, data) => {
    if (err) return res.status(500).send("Erreur serveur");
    
    const db = JSON.parse(data || '{"users":[]}'); // si fichier vide
    const ids = db.users.map(u => u.id);
    const newId = ids.length > 0 ? Math.max(...ids) + 1 : 1;

    const newUser = { id: newId, name, email};
    db.users.push(newUser);

    // Écrire dans db.json
    fs.writeFile("../db.json", JSON.stringify(db, null, 2), (err) => {
      if (err) return res.status(500).send("Erreur serveur");
      res.status(201).json(newUser);
    });
  });
});


app.listen(port, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${port}/api/users`);
  console.log(`🚀 Serveur lancé sur http://localhost:${port}/api/users/1`);

});
