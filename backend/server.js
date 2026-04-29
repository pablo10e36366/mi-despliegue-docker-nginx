const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend funcionando correctamente");
});

app.get("/api/status", (req, res) => {
  res.json({
    mensaje: "Servidor corriendo correctamente",
    estado: "OK",
    puerto: PORT
  });
});

app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});