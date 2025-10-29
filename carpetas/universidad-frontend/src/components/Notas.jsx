import React, { useEffect, useState } from 'react';
import { saveNote, getNotes } from '../services/noteService';

const Notas = () => {
const [materia, setMateria] = useState('');
const [nota, setNota] = useState('');
const [observacion, setObservacion] = useState('');
const [notes, setNotes] = useState([]);

useEffect(() => {
const fetchNotes = async () => {
const res = await getNotes();
setNotes(res.data);
};
fetchNotes();
}, []);

const handleAdd = async () => {
await saveNote({ materia, nota, observacion });
setMateria('');
setNota('');
setObservacion('');
const res = await getNotes();
setNotes(res.data);
};

return (
<div>
<h2>Notas</h2>
<input value={materia} onChange={(e) => setMateria(e.target.value)} placeholder="Materia" />
<input value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Nota" />
<input value={observacion} onChange={(e) => setObservacion(e.target.value)} placeholder="Observación" />
<button onClick={handleAdd}>Agregar Nota</button>
<ul>
{notes.map((note) => (
<li key={note._id}>{note.materia} - {note.nota}</li>
))}
</ul>
</div>
);
};

export default Notas;