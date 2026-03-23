const { body } = require('express-validator');

const createEventRules = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 200 })
    .withMessage('Title must be at most 200 characters'),

  body('description')
    .optional()
    .trim()
    .isString()
    .withMessage('Description must be a string'),

  body('date')
    .notEmpty()
    .withMessage('Date is required')
    .isISO8601()
    .withMessage('Date must be a valid ISO 8601 datetime (e.g. 2025-12-31T18:00:00)'),

  body('total_capacity')
    .notEmpty()
    .withMessage('Total capacity is required')
    .isInt({ min: 1 })
    .withMessage('Total capacity must be a positive integer'),
];

const attendanceRules = [
  body('booking_code')
    .trim()
    .notEmpty()
    .withMessage('Booking code is required')
    .isUUID()
    .withMessage('Booking code must be a valid UUID'),
];

module.exports = {
  createEventRules,
  attendanceRules,
};
