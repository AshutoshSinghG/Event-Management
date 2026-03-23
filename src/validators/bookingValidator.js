const { body } = require('express-validator');

const createBookingRules = [
  body('user_id')
    .notEmpty()
    .withMessage('User ID is required')
    .isInt({ min: 1 })
    .withMessage('User ID must be a positive integer'),

  body('event_id')
    .notEmpty()
    .withMessage('Event ID is required')
    .isInt({ min: 1 })
    .withMessage('Event ID must be a positive integer'),
];

module.exports = {
  createBookingRules,
};
