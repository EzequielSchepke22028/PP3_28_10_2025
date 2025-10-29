import axios from 'axios';

const API_URL = 'http://localhost:3000/api/examnotes';

export const saveExamNotes = async (userId, nota1, nota2, nota3, final) => {
return await axios.post(`${API_URL}/save`, { userId, nota1, nota2, nota3, final });
};

export const getExamNotes = async (userId) => {
return await axios.get(`${API_URL}/${userId}`);
};