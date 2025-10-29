const express = require('express');
const router = express.Router();
const { createProfile, getProfiles } = require('../Controllers/profileController');

router.post('/', createProfile);
router.get('/', getProfiles);

module.exports = router;