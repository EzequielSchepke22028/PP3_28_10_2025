require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Conectado a MongoDB'))
.catch(err => console.error('❌ Error de conexión:', err));

// Ruta temporal para GUARDAR notas SIN autenticación
const Nota = require("./Models/Nota");
app.post('/api/test-notas', async (req, res) => {
  try {
    console.log('🟡 Llegó petición a /api/test-notas');
    console.log('Body recibido:', req.body);
    
    const { materia, nota, observacion, fecha } = req.body;

    const nuevaNota = new Nota({
      materia,
      nota: Number(nota),
      observacion: observacion || "",
      fecha: fecha ? new Date(fecha) : new Date()
    });

    const notaGuardada = await nuevaNota.save();
    console.log('✅ Nota guardada en MongoDB:', notaGuardada);

    res.status(201).json({
      success: true,
      message: "Nota guardada correctamente",
      data: notaGuardada
    });

  } catch (error) {
    console.error('❌ Error guardando nota:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Ruta temporal para OBTENER notas SIN autenticación
app.get('/api/test-cargar-notas', async (req, res) => {
  try {
    console.log('🟡 Solicitando todas las notas (ruta temporal)');
    
    const notas = await Nota.find().sort({ fecha: -1 });
    
    console.log('✅ Notas encontradas:', notas.length);
    
    res.status(200).json({
      success: true,
      data: notas
    });

  } catch (error) {
    console.error('❌ Error obteniendo notas:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

const authRoutes = require('./Routes/auth');
const materiaRoutes = require('./Routes/materias');
const notaRoutes = require('./Routes/notaRoutes');
const eventoRoutes = require('./Routes/eventos');

app.use('/api', authRoutes);
app.use('/api', materiaRoutes);
app.use('/api', notaRoutes);
app.use('/api', eventoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});