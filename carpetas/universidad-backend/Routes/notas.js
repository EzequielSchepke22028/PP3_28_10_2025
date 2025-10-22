const express = require('express');
const router = express.Router();
const notaController = require('../Controllers/notaController');
const auth = require('../Middleware/auth');

// Todas las rutas requieren autenticación
router.use(auth);

// Rutas CRUD para notas
router.post('/notas', notaController.crearNota);
router.get('/notas', notaController.obtenerNotas);
router.get('/notas/:id', notaController.obtenerNota);
router.put('/notas/:id', notaController.actualizarNota);
router.delete('/notas/:id', notaController.eliminarNota);

module.exports = router;