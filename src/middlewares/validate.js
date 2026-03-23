const { validationResult } = require('express-validator');

/**
 * Middleware that runs after express-validator checks.
 * If validation errors exist, returns 400 with the error details.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors:  errors.array().map((e) => ({
        field:   e.path,
        message: e.msg,
      })),
    });
  }

  next();
};

module.exports = validate;
