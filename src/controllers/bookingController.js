const bookingService = require('../services/bookingService');

/**
 * POST /bookings — Create a booking (with transaction).
 */
const createBooking = async (req, res, next) => {
  try {
    const { user_id, event_id } = req.body;
    const booking = await bookingService.createBooking({ user_id, event_id });

    res.status(201).json({
      success:      true,
      message:      'Booking confirmed! Save your booking code.',
      data:         booking,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
};
