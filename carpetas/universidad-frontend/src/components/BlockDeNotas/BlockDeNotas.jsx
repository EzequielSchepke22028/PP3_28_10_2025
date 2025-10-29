import React, { useEffect, useState } from 'react';
import { saveNoteBlock, getNoteBlock } from '../services/noteBlockService';

const BlocDeNotas = () => {
  const [content, setContent] = useState('');
  const userId = localStorage.getItem('userId'); // Recupera el ID del usuario logueado
useEffect(() => {
const fetchNote = async () => {
const res = await getNoteBlock(userId);
if (res.data) setContent(res.data.content);
};
fetchNote();
}, [userId]);

const handleSave = async () => {
await saveNoteBlock(userId, content);
alert('Bloc de notas guardado');
};

return (
<div className="bloc-container">
<h2>Bloc de Notas</h2>
<textarea
value={content}
onChange={(e) => setContent(e.target.value)}
rows={10}
cols={50}
/>
<br />
<button onClick={handleSave} className="bloc-button">Guardar</button>
</div>
);
};

export default BlocDeNotas;