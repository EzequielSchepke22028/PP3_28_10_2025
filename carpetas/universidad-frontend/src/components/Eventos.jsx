import React, { useEffect, useState } from 'react';
import { saveEvent, getEvents } from '../services/eventService';

const Eventos = () => {
const [titulo, setTitulo] = useState('');
const [descripcion, setDescripcion] = useState('');
const [fecha, setFecha] = useState('');
const [hora, setHora] = useState('');
const [tipo, setTipo] = useState('personal');
const [events, setEvents] = useState([]);

useEffect(() => {
const fetchEvents = async () => {
const res = await getEvents();
setEvents(res.data);
};
fetchEvents();
}, []);

const handleAdd = async () => {
await saveEvent({ titulo, descripcion, fecha, hora, tipo });
setTitulo('');
setDescripcion('');
setFecha('');
setHora('');
const res = await getEvents();
setEvents(res.data);
};

return (
<div>
<h2>Eventos</h2>
<input value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Título" />
<input value={descripcion} onChange={(e) => setDescripcion(e.target.value)} placeholder="Descripción" />
<input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
<input type="time" value={hora} onChange={(e) => setHora(e.target.value)} />
<select value={tipo} onChange={(e) => setTipo(e.target.value)}>
<option value="examen">Examen</option>
<option value="tarea">Tarea</option>
<option value="clase">Clase</option>
<option value="personal">Personal</option>
<option value="otros">Otros</option>
</select>
<button onClick={handleAdd}>Agregar Evento</button>
<ul>
{events.map((event) => (
<li key={event._id}>{event.titulo} - {event.fecha}</li>
))}
</ul>
</div>
);
};

export default Eventos;