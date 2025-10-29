import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api/videos';

export const saveVideo = async (video) => {
  return await axios.post(API_URL, video);
};

const VideoForm = () => {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !url) {
      alert('Título y URL son obligatorios');
      return;
    }

    try {
      await saveVideo({ title, url, description });
      alert('Video guardado en MongoDB');
      setTitle('');
      setUrl('');
      setDescription('');
    } catch (error) {
      alert('Error guardando video: ' + error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Título"
      />
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="URL de YouTube"
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Descripción"
      />
      <button type="submit">Guardar Video</button>
    </form>
  );
};

export default VideoForm;

/*import React, { useState } from 'react';
import { saveVideo } from '../services/videoService';
import axios from 'axios';

const VideoForm = () => {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const API_URL = 'http://localhost:3000/api/videos';  //const API_URL = 'http://localhost:5005/api/videos';

  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveVideo({ title, url, description });
    alert('Video guardado en MongoDB');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Título" />
      <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL de YouTube" />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Descripción" />
      <button type="submit">Guardar Video</button>
    </form>
  );
};

export const addVideo = async (userId, url, title) => {
return await axios.post(API_URL, {
userId,
url,
title,
description: '' // si querés agregar descripción
});
};

export const getVideos = async (userId) => {
return await axios.get(`${API_URL}?userId=${userId}`);
};

export default VideoForm; */

/*import React, { useEffect, useState } from 'react';
import { addVideo, getVideos } from '../services/videoService';

const VideosYT = () => {
const userId = localStorage.getItem('userId');
const [url, setUrl] = useState('');
const [title, setTitle] = useState('');
const [videos, setVideos] = useState([]);

useEffect(() => {
const fetchVideos = async () => {
const res = await getVideos(userId);
setVideos(res.data);
};
fetchVideos();
}, [userId]);

const handleAdd = async () => {
await addVideo(userId, url, title);
setUrl('');
setTitle('');
const res = await getVideos(userId);
setVideos(res.data);
};

return (
<div className="videos-container">
<h2>Videos de YouTube</h2>
<input
type="text"
value={title}
onChange={(e) => setTitle(e.target.value)}
placeholder="Título del video"
/>
<input
type="text"
value={url}
onChange={(e) => setUrl(e.target.value)}
placeholder="URL de YouTube"
/>
<button onClick={handleAdd}>Agregar Video</button>

<ul>
{videos.map((video) => (
<li key={video._id}>
<p>{video.title}</p>
<iframe
width="300"
height="170"
src={`https://www.youtube.com/embed/${video.url.split('v=')[1]}`}
title={video.title}
frameBorder="0"
allowFullScreen
></iframe>
</li>
))}
</ul>
</div>
);
};

export default VideosYT;*/