import axios from 'axios';

const API_URL = 'http://localhost:3000/api/videos';

export const saveVideo = async (videoData) => {
  return await axios.post(API_URL, videoData);
};

export const getVideos = async (userId) => {
return await axios.get(`${API_URL}?userId=${userId}`);
};



/*export const addVideo = async (userId, url, title) => {
return await axios.post(`${API_URL}/add`, { userId, url, title });
};

export const getVideos = async () => {
  return await axios.get(API_URL);
};

export const getVideos = async (userId) => {
return await axios.get(`${API_URL}/${userId}`);
};*/