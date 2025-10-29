import axios from 'axios';

const API_URL = 'http://localhost:PORT/api/noteblock'; // Reemplazá PORT por el puerto real

export const saveNoteBlock = async (userId, content) => {
return await axios.post(`${API_URL}/save`, { userId, content });
};

export const getNoteBlock = async (userId) => {
return await axios.get(`${API_URL}/${userId}`);
};