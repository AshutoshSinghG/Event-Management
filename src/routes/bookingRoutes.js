const express  = require('express');
const router   = express.Router();
const validate = require('../middlewares/validate');
const { createBookingRules } = require('../validators/bookingValidator');
const bookingController = require('../controllers/bookingController');

// POST /bookings → Book a ticket
router.post('/', createBookingRules, validate, bookingController.createBooking);

module.exports = router;
