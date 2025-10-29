const express = require('express');
const router = express.Router();
const { createVideo, getVideosByUser } = require('../Controllers/videoController');

router.post('/', createVideo);
router.get('/', getVideosByUser);

module.exports = router;

/*const express = require('express');
const router = express.Router();
const Video = require('../Models/Video');

router.post('/', async (req, res) => {
  try {
    const { userId, title, url, description } = req.body;
    const newVideo = new Video({userId, title, url, description });
    await newVideo.save();
    res.status(201).json(newVideo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    const videos = await Video.find({ userId }); //    const videos = await Video.find();
    res.json(videos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;*/