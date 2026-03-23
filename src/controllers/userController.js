const bookingService = require('../services/bookingService');

/**
 * GET /users/:id/bookings — Get all bookings for a user.
 */
const getUserBookings = async (req, res, next) => {
  try {
    const userId = parseInt(req.params.id, 10);

    if (isNaN(userId) || userId < 1) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID',
      });
    }

    const result = await bookingService.getUserBookings(userId);

    res.status(200).json({
      success: true,
      data:    result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserBookings,
};
