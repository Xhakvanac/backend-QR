const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/database");
const registroRoutes = require("./infrastructure/web/routes/registroRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/registros", registroRoutes);

// Conectar a DB y levantar server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  });
});
