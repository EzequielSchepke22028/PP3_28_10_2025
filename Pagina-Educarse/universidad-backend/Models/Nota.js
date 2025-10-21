const mongoose = require('mongoose');

const notaSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true
  },
  contenido: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: '#ffd700'
  },
  categoria: {
    type: String,
    default: 'General'
  },
  usuarioId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Nota', notaSchema);