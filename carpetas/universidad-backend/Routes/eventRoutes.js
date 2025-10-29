const express = require('express');
const router = express.Router();
const { createEvent, getEvents } = require('../Controllers/eventController');

router.post('/', createEvent);
router.get('/', getEvents);

module.exports = router;