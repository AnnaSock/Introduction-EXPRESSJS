import express from "express";

const app = express();
const port = 3000;
app.get("/", (req, res) => {
  console.log(res)
  res.send("Hello depuis Express 😎");
});

app.listen(port, () => {
  console.log(`Serveur lancé sur http://localhost:${port}`);
});