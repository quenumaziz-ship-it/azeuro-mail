const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Afficher la page d'accueil
app.use(express.static(__dirname));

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
