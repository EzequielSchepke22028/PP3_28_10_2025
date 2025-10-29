import React, { useEffect, useState } from 'react';
import { saveExamNotes, getExamNotes } from '../../services/examNoteService';

const handleExport = () => {
const userId = localStorage.getItem('userId');
window.open(`http://localhost:3000/api/export/${userId}`);
};

<button onClick={handleExport}>Exportar todas mis notas</button>

const NotasDeExamen = () => {
const userId = localStorage.getItem('userId');
const [nota1, setNota1] = useState('');
const [nota2, setNota2] = useState('');
const [nota3, setNota3] = useState('');
const [final, setFinal] = useState('');
const [promedio, setPromedio] = useState(null);

useEffect(() => {
const fetchNotas = async () => {
const res = await getExamNotes(userId);
if (res.data) {
setNota1(res.data.nota1 || '');
setNota2(res.data.nota2 || '');
setNota3(res.data.nota3 || '');
setFinal(res.data.final || '');
setPromedio(res.data.promedio || null);
}
};
fetchNotas();
}, [userId]);

const handleSave = async () => {
const res = await saveExamNotes(userId, Number(nota1), Number(nota2), Number(nota3), Number(final));
setPromedio(res.data.promedio);
alert('Notas guardadas');
};

return (
<div className="notas-container">
<h2>Notas de Exámenes</h2>
<input type="number" value={nota1} onChange={(e) => setNota1(e.target.value)} placeholder="Nota 1" />
<input type="number" value={nota2} onChange={(e) => setNota2(e.target.value)} placeholder="Nota 2" />
<input type="number" value={nota3} onChange={(e) => setNota3(e.target.value)} placeholder="Nota 3" />
<input type="number" value={final} onChange={(e) => setFinal(e.target.value)} placeholder="Final" />
<button onClick={handleSave}>Guardar</button>
{promedio !== null && <p>Promedio general: {promedio.toFixed(2)}</p>}
</div>
);
};

export default NotasDeExamen;