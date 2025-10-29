const express = require('express');
const router = express.Router();
const { createNote, getNotes } = require('../Controllers/noteController');

router.post('/', createNote);
router.get('/', getNotes);

module.exports = router;