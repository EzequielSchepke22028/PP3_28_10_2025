import React, { useEffect, useState } from 'react';
import { saveVideo, getVideos } from '../services/videoService';

const VideosYT = () => {
const userId = localStorage.getItem('userId');
const [title, setTitle] = useState('');
const [url, setUrl] = useState('');
const [videos, setVideos] = useState([]);

useEffect(() => {
const fetchVideos = async () => {
const res = await getVideos(userId);
setVideos(res.data);
};
fetchVideos();
}, [userId]);

const handleAdd = async () => {
await saveVideo({ userId, title, url });
setTitle('');
setUrl('');
const res = await getVideos(userId);
setVideos(res.data);
};

return (
<div>
<h2>Videos</h2>
<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Título" />
<input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL" />
<button onClick={handleAdd}>Agregar</button>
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

export default VideosYT;