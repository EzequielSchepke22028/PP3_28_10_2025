import axios from 'axios';
const API_URL = 'http://localhost:3000/api/notes';

export const saveNote = async (noteData) => {
return await axios.post(API_URL, noteData);
};

export const getNotes = async () => {
return await axios.get(API_URL);
};