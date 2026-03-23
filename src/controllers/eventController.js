const eventService = require('../services/eventService');

/**
 * GET /events — List all upcoming events.
 */
const listEvents = async (req, res, next) => {
  try {
    const events = await eventService.getAllEvents();

    res.status(200).json({
      success: true,
      count:   events.length,
      data:    events,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /events — Create a new event.
 */
const createEvent = async (req, res, next) => {
  try {
    const { title, description, date, total_capacity } = req.body;
    const event = await eventService.createEvent({ title, description, date, total_capacity });

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data:    event,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /events/:id/attendance — Record attendance with booking code.
 */
const recordAttendance = async (req, res, next) => {
  try {
    const eventId     = parseInt(req.params.id, 10);
    const { booking_code } = req.body;

    const result = await eventService.recordAttendance(eventId, booking_code);

    res.status(200).json({
      success: true,
      data:    result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listEvents,
  createEvent,
  recordAttendance,
};
