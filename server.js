const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
    <h1>Bienvenue sur AZEURO MAIL</h1>
    <p>Votre messagerie professionnelle arrive bientôt.</p>
  `);
});

app.get("/api/status", (req, res) => {
  res.json({
    application: "AZEURO MAIL",
    status: "online",
    version: "1.0.0"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("AZEURO MAIL démarré sur le port " + PORT);
});
