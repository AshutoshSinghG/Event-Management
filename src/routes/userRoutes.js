const express = require('express');
const router  = express.Router();
const userController = require('../controllers/userController');

// GET /users/:id/bookings → Get a user's bookings
router.get('/:id/bookings', userController.getUserBookings);

module.exports = router;
