require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const itemRoutes = require("./routes/itemRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/items", itemRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
