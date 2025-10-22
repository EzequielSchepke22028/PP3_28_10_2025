const express = require('express');
const router = express.Router();
const eventoController = require('../Controllers/eventoController');
const auth = require('../Middleware/auth');

// Todas las rutas requieren autenticación
router.use(auth);

// Rutas CRUD para eventos
router.post('/eventos', eventoController.crearEvento);
router.get('/eventos', eventoController.obtenerEventos);
router.get('/eventos/fecha/:fecha', eventoController.obtenerEventosPorFecha);
router.put('/eventos/:id', eventoController.actualizarEvento);
router.delete('/eventos/:id', eventoController.eliminarEvento);

module.exports = router;