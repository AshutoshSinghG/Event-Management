const pool = require('../config/db');
const { v4: uuidv4 } = require('uuid');

/**
 * Create a booking inside a MySQL transaction.
 *
 * Uses SELECT ... FOR UPDATE to lock the event row, preventing race conditions
 * where two concurrent requests might both see remaining_tickets > 0 and
 * oversell.
 */
const createBooking = async ({ user_id, event_id }) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    // 1. Lock the event row and check availability
    const [events] = await connection.query(
      `SELECT id, title, remaining_tickets
       FROM events
       WHERE id = ?
       FOR UPDATE`,
      [event_id]
    );

    if (events.length === 0) {
      const error = new Error('Event not found');
      error.statusCode = 404;
      throw error;
    }

    const event = events[0];

    if (event.remaining_tickets <= 0) {
      const error = new Error('No tickets available for this event');
      error.statusCode = 400;
      throw error;
    }

    // 2. Check if user already booked this event
    const [existingBooking] = await connection.query(
      `SELECT id FROM bookings WHERE user_id = ? AND event_id = ?`,
      [user_id, event_id]
    );

    if (existingBooking.length > 0) {
      const error = new Error('User has already booked this event');
      error.statusCode = 409;
      throw error;
    }

    // 3. Check if user exists
    const [users] = await connection.query(
      `SELECT id FROM users WHERE id = ?`,
      [user_id]
    );

    if (users.length === 0) {
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }

    // 4. Generate unique booking code
    const bookingCode = uuidv4();

    // 5. Insert booking
    const [result] = await connection.query(
      `INSERT INTO bookings (user_id, event_id, booking_code)
       VALUES (?, ?, ?)`,
      [user_id, event_id, bookingCode]
    );

    // 6. Decrement remaining_tickets
    await connection.query(
      `UPDATE events SET remaining_tickets = remaining_tickets - 1 WHERE id = ?`,
      [event_id]
    );

    await connection.commit();

    return {
      id:           result.insertId,
      user_id,
      event_id,
      booking_code: bookingCode,
      event_title:  event.title,
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

/**
 * Retrieve all bookings for a specific user.
 */
const getUserBookings = async (userId) => {
  // Verify user exists
  const [users] = await pool.query(`SELECT id, name FROM users WHERE id = ?`, [userId]);

  if (users.length === 0) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  const [bookings] = await pool.query(
    `SELECT
       b.id,
       b.booking_code,
       b.booking_date,
       e.id    AS event_id,
       e.title AS event_title,
       e.date  AS event_date
     FROM bookings b
     JOIN events e ON e.id = b.event_id
     WHERE b.user_id = ?
     ORDER BY b.booking_date DESC`,
    [userId]
  );

  return {
    user: users[0],
    bookings,
  };
};

module.exports = {
  createBooking,
  getUserBookings,
};
