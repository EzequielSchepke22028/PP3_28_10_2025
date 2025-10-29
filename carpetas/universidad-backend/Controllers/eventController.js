const Evento = require('../Models/Evento');

exports.createEvent = async (req, res) => {
try {
const { titulo, descripcion, fecha, hora, tipo, materia, usuarioId } = req.body;
const newEvent = new Evento({ titulo, descripcion, fecha, hora, tipo, materia, usuarioId });
await newEvent.save();
res.status(201).json(newEvent);
} catch (err) {
res.status(500).json({ error: err.message });
}
};

exports.getEvents = async (req, res) => {
try {
const events = await Evento.find();
res.json(events);
} catch (err) {
res.status(500).json({ error: err.message });
}
};