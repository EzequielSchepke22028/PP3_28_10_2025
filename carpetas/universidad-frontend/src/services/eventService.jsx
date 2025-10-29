import axios from 'axios';
const API_URL = 'http://localhost:3000/api/events';

export const saveEvent = async (eventData) => {
return await axios.post(API_URL, eventData);
};

export const getEvents = async () => {
return await axios.get(API_URL);
};