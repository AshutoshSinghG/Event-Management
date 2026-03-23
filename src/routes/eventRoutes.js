const express  = require('express');
const router   = express.Router();
const validate = require('../middlewares/validate');
const { createEventRules, attendanceRules } = require('../validators/eventValidator');
const eventController = require('../controllers/eventController');

// GET  /events           → List all upcoming events
router.get('/', eventController.listEvents);

// POST /events           → Create a new event
router.post('/', createEventRules, validate, eventController.createEvent);

// POST /events/:id/attendance → Record attendance via booking code
router.post('/:id/attendance', attendanceRules, validate, eventController.recordAttendance);

module.exports = router;
