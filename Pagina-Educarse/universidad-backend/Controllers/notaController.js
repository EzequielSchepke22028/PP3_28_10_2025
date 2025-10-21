const Nota = require('../Models/Nota');

// Crear nueva nota
exports.crearNota = async (req, res) => {
  try {
    const nota = new Nota({
      ...req.body,
      usuarioId: req.user.id
    });
    await nota.save();
    res.status(201).json(nota);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Obtener todas las notas del usuario
exports.obtenerNotas = async (req, res) => {
  try {
    const notas = await Nota.find({ usuarioId: req.user.id });
    res.json(notas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener una nota por ID
exports.obtenerNota = async (req, res) => {
  try {
    const nota = await Nota.findOne({ 
      _id: req.params.id, 
      usuarioId: req.user.id 
    });
    if (!nota) {
      return res.status(404).json({ error: 'Nota no encontrada' });
    }
    res.json(nota);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar nota
exports.actualizarNota = async (req, res) => {
  try {
    const nota = await Nota.findOneAndUpdate(
      { _id: req.params.id, usuarioId: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!nota) {
      return res.status(404).json({ error: 'Nota no encontrada' });
    }
    res.json(nota);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar nota
exports.eliminarNota = async (req, res) => {
  try {
    const nota = await Nota.findOneAndDelete({ 
      _id: req.params.id, 
      usuarioId: req.user.id 
    });
    if (!nota) {
      return res.status(404).json({ error: 'Nota no encontrada' });
    }
    res.json({ message: 'Nota eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};