const pool = require('../config/db');

/**
 * Fetch all upcoming events (date >= now).
 */
const getAllEvents = async () => {
  const [rows] = await pool.query(
    `SELECT id, title, description, date, total_capacity, remaining_tickets, created_at
     FROM events
     WHERE date >= NOW()
     ORDER BY date ASC`
  );
  return rows;
};

/**
 * Create a new event.
 * Sets remaining_tickets equal to total_capacity initially.
 */
const createEvent = async ({ title, description, date, total_capacity }) => {
  const [result] = await pool.query(
    `INSERT INTO events (title, description, date, total_capacity, remaining_tickets)
     VALUES (?, ?, ?, ?, ?)`,
    [title, description || null, date, total_capacity, total_capacity]
  );

  return {
    id: result.insertId,
    title,
    description: description || null,
    date,
    total_capacity,
    remaining_tickets: total_capacity,
  };
};

/**
 * Record attendance for an event using a booking code.
 * Returns the number of tickets booked by that user for the event.
 */
const recordAttendance = async (eventId, bookingCode) => {
  // 1. Find the booking by code + event
  const [bookings] = await pool.query(
    `SELECT b.id AS booking_id, b.user_id, b.event_id, u.name AS user_name
     FROM bookings b
     JOIN users u ON u.id = b.user_id
     WHERE b.booking_code = ? AND b.event_id = ?`,
    [bookingCode, eventId]
  );

  if (bookings.length === 0) {
    const error = new Error('Invalid booking code for this event');
    error.statusCode = 404;
    throw error;
  }

  const booking = bookings[0];

  // 2. Check if attendance already recorded
  const [existing] = await pool.query(
    `SELECT id FROM event_attendance WHERE booking_id = ?`,
    [booking.booking_id]
  );

  if (existing.length > 0) {
    const error = new Error('Attendance already recorded for this booking');
    error.statusCode = 409;
    throw error;
  }

  // 3. Record attendance
  await pool.query(
    `INSERT INTO event_attendance (booking_id) VALUES (?)`,
    [booking.booking_id]
  );

  // 4. Count how many tickets this user booked for this event
  const [countResult] = await pool.query(
    `SELECT COUNT(*) AS tickets_booked
     FROM bookings
     WHERE user_id = ? AND event_id = ?`,
    [booking.user_id, booking.event_id]
  );

  return {
    message:        'Attendance recorded successfully',
    user_name:      booking.user_name,
    event_id:       booking.event_id,
    tickets_booked: countResult[0].tickets_booked,
  };
};

module.exports = {
  getAllEvents,
  createEvent,
  recordAttendance,
};
