const AppError = require('../utils/AppError');

function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: { message: err.message, details: err.details },
    });
  }

  // A race condition on the unique email index
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ error: { message: 'Resource already exists' } });
  }

  // Malformed JSON in the request body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: { message: 'Invalid JSON' } });
  }
if (err.name === 'SequelizeExclusionConstraintError') {
    return res.status(409).json({ error: { message: 'This time slot is already booked' } });
  }
  console.error(err);
  res.status(500).json({ error: { message: 'Internal server error' } });
}

module.exports = errorHandler;