const express = require('express');
const router = express.Router();
const encodingController = require('../controllers/encodingController');

// Route for encoding text to Base64
router.post('/encode', encodingController.encodeToBase64);

// Route for decoding Base64 to text
router.post('/decode', encodingController.decodeFromBase64);

module.exports = router;