//Esta ok
const mongoose = require("mongoose");

const notaSchema = new mongoose.Schema({
  materia: {
    type: String,
    required: true,
  },
  nota: {
    type: Number,
    required: true,
  },
  observacion: {
    type: String,
  },
  fecha: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Note", notaSchema);