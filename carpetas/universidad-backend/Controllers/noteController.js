const Nota = require('../Models/Nota');

exports.createNote = async (req, res) => {
try {
const { materia, nota, observacion } = req.body;
const newNote = new Nota({ materia, nota, observacion });
await newNote.save();
res.status(201).json(newNote);
} catch (err) {
res.status(500).json({ error: err.message });
}
};

exports.getNotes = async (req, res) => {
try {
const notes = await Nota.find();
res.json(notes);
} catch (err) {
res.status(500).json({ error: err.message });
}
};