import axios from 'axios';

const API_URL = 'http://localhost:3000/api/videos';

export const saveVideo = async (videoData) => {
  return await axios.post(API_URL, videoData);
};

/*export const addVideo = async (userId, url, title) => {
return await axios.post(API_URL, {
userId,
url,
title,
description: '' // si querés agregar descripción
});
};*/

export const getVideos = async (userId) => {
return await axios.get(`${API_URL}?userId=${userId}`);
};
