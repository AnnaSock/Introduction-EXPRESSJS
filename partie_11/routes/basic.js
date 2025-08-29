import express from "express";
const router = express.Router();

// Route /about
router.get("/about", (req, res) => {
  res.send("<h1 style='color:blue; font-family:sans-serif;'>Bienvenue sur la page À propos</h1>");
});

// Route /contact
router.get("/contact", (req, res) => {
  res.send("<h1 style='color:green; font-family:sans-serif;'>Contactez-nous à contact@example.com</h1>");
});

export default router;
