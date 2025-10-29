const express = require("express");
const router = express.Router();
const { crearNota, obtenerNotas } = require("../Controllers/notaController");

// Ruta para guardar nota
router.post("/crear", crearNota);

// Ruta para obtener todas las notas
router.get("/notas", obtenerNotas);

module.exports = router;