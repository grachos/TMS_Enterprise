const { logger } = require('../../shared/logger');
const { AppError } = require('../../shared/errors/AppError');

function errorHandler(err, req, res, _next) {
  if (err instanceof AppError) {
    logger.warn(`${err.code}: ${err.message}`, {
      method: req.method,
      url: req.originalUrl,
      userId: req.user?.id,
      details: err.details,
    });

    return res.status(err.statusCode).json({
      error: true,
      message: err.message,
      code: err.code,
      details: err.details,
    });
  }

  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    logger.warn('Database validation error:', err);

    return res.status(400).json({
      error: true,
      message: 'Validation failed',
      code: 'DB_VALIDATION_ERROR',
      details: err.errors?.map((e) => ({
        field: e.path,
        message: e.message,
        value: e.value,
      })),
    });
  }

  logger.error('Unhandled error:', {
    error: err.message,
    stack: err.stack,
    method: req.method,
    url: req.originalUrl,
  });

  return res.status(500).json({
    error: true,
    message: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message,
    code: 'INTERNAL_ERROR',
  });
}

module.exports = { errorHandler };
