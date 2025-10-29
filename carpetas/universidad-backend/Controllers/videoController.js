const Video = require('../Models/Video');

exports.createVideo = async (req, res) => {
try {
const { userId, title, url, description } = req.body;
const newVideo = new Video({ userId, title, url, description });
await newVideo.save();
res.status(201).json(newVideo);
} catch (err) {
res.status(500).json({ error: err.message });
}
};

exports.getVideosByUser = async (req, res) => {
try {
const { userId } = req.query;
const videos = await Video.find({ userId });
res.json(videos);
} catch (err) {
res.status(500).json({ error: err.message });
}
};