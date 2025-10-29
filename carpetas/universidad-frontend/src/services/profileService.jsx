import axios from 'axios';
const API_URL = 'http://localhost:3000/api/profiles';

export const saveProfile = async (profileData) => {
return await axios.post(API_URL, profileData);
};

export const getProfiles = async (userId) => {
return await axios.get(`${API_URL}?userId=${userId}`);
};