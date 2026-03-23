/**
 * Global error handling middleware.
 * Catches unhandled errors thrown in route handlers / services
 * and returns a consistent JSON error response.
 */
const errorHandler = (err, _req, res, _next) => {
  console.error('Unhandled error:', err);

  const statusCode = err.statusCode || 500;
  const message    = err.message    || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorHandler;
