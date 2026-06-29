const { ValidationError } = require('../../shared/errors/AppError');

function validate(schema) {
  return (req, res, next) => {
    try {
      const result = schema.safeParse({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      if (!result.success) {
        const details = result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
          code: issue.code,
        }));

        throw new ValidationError('Request validation failed', details);
      }

      req.validated = result.data;
      next();
    } catch (error) {
      next(error);
    }
  };
}

function validateQuery(schema) {
  return (req, res, next) => {
    try {
      const result = schema.safeParse(req.query);

      if (!result.success) {
        const details = result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        }));

        throw new ValidationError('Query validation failed', details);
      }

      req.validatedQuery = result.data;
      next();
    } catch (error) {
      next(error);
    }
  };
}

module.exports = { validate, validateQuery };
