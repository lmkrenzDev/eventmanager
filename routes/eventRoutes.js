const express = require('express');
const eventController = require('../controllers/eventController');

const router = express.Router();

// Startseite mit Event-Liste
router.get('/', eventController.showHome);

// Neues Event anlegen
router.post('/events', eventController.createEvent);

module.exports = router;