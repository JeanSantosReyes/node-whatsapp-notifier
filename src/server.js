require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const clienteRoutes = require("./routes/cliente.routes");
const { initializeWhatsApp } = require("./services/whatsapp.service");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    ok: true,
    message: "API funcionando correctamente",
  });
});

app.use("/api/clientes", clienteRoutes);

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  await connectDB();

  initializeWhatsApp();

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
};

startServer();