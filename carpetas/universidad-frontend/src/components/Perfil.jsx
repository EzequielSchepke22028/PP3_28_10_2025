import React, { useEffect, useState } from 'react';
import { saveProfile, getProfiles } from '../services/profileService';

const Perfil = () => {
const userId = localStorage.getItem('userId');
const [carrera, setCarrera] = useState('');
const [materias, setMaterias] = useState('');
const [profiles, setProfiles] = useState([]);

useEffect(() => {
const fetchProfiles = async () => {
const res = await getProfiles(userId);
setProfiles(res.data);
};
fetchProfiles();
}, [userId]);

const handleAdd = async () => {
await saveProfile({ userId, carrera, materias: materias.split(',') });
setCarrera('');
setMaterias('');
const res = await getProfiles(userId);
setProfiles(res.data);
};

return (
<div>
<h2>Perfil</h2>
<input value={carrera} onChange={(e) => setCarrera(e.target.value)} placeholder="Carrera" />
<input value={materias} onChange={(e) => setMaterias(e.target.value)} placeholder="Materias separadas por coma" />
<button onClick={handleAdd}>Guardar Perfil</button>
<ul>
{profiles.map((profile) => (
<li key={profile._id}>{profile.carrera} - {profile.materias.join(', ')}</li>
))}
</ul>
</div>
);
};

export default Perfil;