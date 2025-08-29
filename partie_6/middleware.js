import express from "express";

const app = express();
const port = 3000;


app.use((req, res, next) => {
  const start = Date.now(); // démarrer le timer

  // Quand la réponse est terminée
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`⏱️ ${req.method} ${req.url} - ${duration}ms`);
  });

  next(); // passer au middleware suivant ou à la route
});


app.get("/", (req, res) => {
  res.send("Hello depuis Express 😎");
});

app.get("/dashbord", (req, res) => {
  res.send("Page d'accueil 😎");
});

app.get("/commande", (req, res) => {
  res.send("Commander ce que vous voulez 😎");
});



app.listen(port, () => {
  console.log(`Serveur lancé sur http://localhost:${port}`);
});