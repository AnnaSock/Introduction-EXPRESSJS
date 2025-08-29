import express from "express";
const app = express();
const port = 3000;

// Page d'accueil
app.get("/", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>Accueil</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          text-align: center;
          padding: 50px;
          margin: 0;
        }
        h1 {
          font-size: 2.5rem;
          margin-bottom: 20px;
        }
        nav {
          margin: 20px 0;
        }
        nav a {
          color: white;
          text-decoration: none;
          margin: 0 15px;
          padding: 10px 20px;
          background: rgba(255,255,255,0.2);
          border-radius: 5px;
          transition: background 0.3s;
        }
        nav a:hover {
          background: rgba(255,255,255,0.3);
        }
      </style>
    </head>
    <body>
      <h1>Bienvenue sur mon site Express</h1>
      <nav>
        <a href="/">Accueil</a>
        <a href="/about">À propos</a>
        <a href="/contact">Contact</a>
        <a href="/time">Heure</a>
      </nav>
      <p>Ceci est la page d'accueil de mon application Express.js</p>
    </body>
    </html>
  `);
});

// Page À propos
app.get("/about", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>À propos</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #fbc2eb, #a6c1ee);
          color: #333;
          text-align: center;
          padding: 50px;
          margin: 0;
        }
        h1 {
          font-size: 2.5rem;
          margin-bottom: 20px;
        }
        nav {
          margin: 20px 0;
        }
        nav a {
          color: #333;
          text-decoration: none;
          margin: 0 15px;
          padding: 10px 20px;
          background: rgba(255,255,255,0.7);
          border-radius: 5px;
          transition: background 0.3s;
        }
        nav a:hover {
          background: rgba(255,255,255,0.9);
        }
      </style>
    </head>
    <body>
      <h1>À propos de nous</h1>
      <nav>
        <a href="/">Accueil</a>
        <a href="/about">À propos</a>
        <a href="/contact">Contact</a>
        <a href="/time">Heure</a>
      </nav>
      <p>Nous sommes une petite équipe passionnée par le développement web.</p>
      <p>Notre mission est de créer des applications simples et efficaces.</p>
    </body>
    </html>
  `);
});

// Page Contact
app.get("/contact", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>Contact</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #ff9a9e, #fad0c4);
          color: #333;
          text-align: center;
          padding: 50px;
          margin: 0;
        }
        h1 {
          font-size: 2.5rem;
          margin-bottom: 20px;
        }
        nav {
          margin: 20px 0;
        }
        nav a {
          color: #333;
          text-decoration: none;
          margin: 0 15px;
          padding: 10px 20px;
          background: rgba(255,255,255,0.7);
          border-radius: 5px;
          transition: background 0.3s;
        }
        nav a:hover {
          background: rgba(255,255,255,0.9);
        }
        .contact-info {
          margin: 30px 0;
          padding: 20px;
          background: rgba(255,255,255,0.8);
          border-radius: 10px;
          display: inline-block;
        }
      </style>
    </head>
    <body>
      <h1>Contactez-nous</h1>
      <nav>
        <a href="/">Accueil</a>
        <a href="/about">À propos</a>
        <a href="/contact">Contact</a>
        <a href="/time">Heure</a>
      </nav>
      <div class="contact-info">
        <p><strong>Email:</strong> contact@monsite.com</p>
        <p><strong>Téléphone:</strong> 01 23 45 67 89</p>
        <p><strong>Adresse:</strong> 123 Rue de la Paix, Paris</p>
      </div>
    </body>
    </html>
  `);
});

// Page Time - Heure actuelle
app.get("/time", (req, res) => {
  const now = new Date();
  const currentTime = now.toLocaleString('fr-FR');
  const currentDate = now.toLocaleDateString('fr-FR');
  
  res.send(`
    <html>
    <head>
      <title>Heure actuelle</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #4facfe, #00f2fe);
          color: white;
          text-align: center;
          padding: 50px;
          margin: 0;
        }
        h1 {
          font-size: 2.5rem;
          margin-bottom: 20px;
        }
        nav {
          margin: 20px 0;
        }
        nav a {
          color: white;
          text-decoration: none;
          margin: 0 15px;
          padding: 10px 20px;
          background: rgba(255,255,255,0.2);
          border-radius: 5px;
          transition: background 0.3s;
        }
        nav a:hover {
          background: rgba(255,255,255,0.3);
        }
        .time-display {
          margin: 40px 0;
          padding: 30px;
          background: rgba(255,255,255,0.2);
          border-radius: 15px;
          display: inline-block;
        }
        .time {
          font-size: 3rem;
          font-weight: bold;
          margin: 10px 0;
        }
        .date {
          font-size: 1.5rem;
          margin: 10px 0;
        }
      </style>
    </head>
    <body>
      <h1>Heure Actuelle</h1>
      <nav>
        <a href="/">Accueil</a>
        <a href="/about">À propos</a>
        <a href="/contact">Contact</a>
        <a href="/time">Heure</a>
      </nav>
      <div class="time-display">
        <div class="date">📅 ${currentDate}</div>
        <div class="time">🕐 ${currentTime}</div>
      </div>
      <p>Actualisez la page pour voir l'heure mise à jour</p>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${port}`);
  console.log(`📱 Pages disponibles:`);
  console.log(`   → Accueil: http://localhost:${port}/`);
  console.log(`   → À propos: http://localhost:${port}/about`);
  console.log(`   → Contact: http://localhost:${port}/contact`);
  console.log(`   → Heure: http://localhost:${port}/time`);
});