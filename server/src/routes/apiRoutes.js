const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const weatherController = require('../controllers/weatherController');
const mandiController = require('../controllers/mandiController');
const communityController = require('../controllers/communityController');

// AI Routes
router.post('/ai/chat', aiController.getAIResponse);
router.post('/ai/detect', aiController.detectCropDisease);

// Weather Routes
router.get('/weather', weatherController.getWeather);

// Mandi Routes
router.get('/mandi', mandiController.getMandiData);

// Community Routes
router.get('/community', communityController.getPosts);
router.post('/community', communityController.createPost);

module.exports = router;
