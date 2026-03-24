require("dotenv").config();
const express = require("express");
const connectDB = require("./db");
const itemRoutes = require("./routes/itemRoutes");
const app = express();
// Connexion à MongoDB
connectDB();
// Middleware pour parser le JSON
app.use(express.json());
// Routes
app.use("/api/items", itemRoutes);
// Démarrer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
