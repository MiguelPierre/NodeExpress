const express = require("express");
const app = express();
const PORT = 3000;

// Middleware para entender JSON en peticiones POST
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.send("👋 Bienvenido a mi primer servidor con Express");
});

// Ruta que devuelve datos en JSON
app.get("/usuarios", (req, res) => {
  res.json([
    { id: 1, nombre: "Ana" },
    { id: 2, nombre: "Luis" },
    { id: 3, nombre: "María" }
  ]);
});

// Ruta que recibe datos (ejemplo: crear usuario)
app.post("/usuarios", (req, res) => {
  const nuevoUsuario = req.body;
  res.json({
    mensaje: "Usuario creado con éxito",
    usuario: nuevoUsuario
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});
