import express from "express";
const app = express();
const port = 3000;

app.get("/hello/:name", (req, res) => {
  const name = req.params.name;
  console.log(name)
  res.send(`Hello ${name} !`);
});

app.get("/search", (req, res) => {
  const query = req.query.q;
  res.send(`Vous avez cherché : ${query}`);
});

app.listen(port, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${port}`);
  console.log(`➡️ Exemple: http://localhost:${port}/hello/Astou`);
  console.log(`➡️ Exemple: http://localhost:${port}/search?q=express`);
});
