const jwt = require('jsonwebtoken');
const { UnauthorizedError, ForbiddenError } = require('../../shared/errors/AppError');
const { logger } = require('../../shared/logger');

function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('No token provided');
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      issuer: process.env.JWT_ISSUER || 'tms-enterprise',
    });

    req.user = {
      id: decoded.sub,
      email: decoded.email,
      role: decoded.role,
      permissions: decoded.permissions || [],
      agenciaId: decoded.agenciaId,
      terceroId: decoded.terceroId,
    };

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(new UnauthorizedError('Token expired'));
    }
    if (error.name === 'JsonWebTokenError') {
      return next(new UnauthorizedError('Invalid token'));
    }
    return next(error);
  }
}

function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required'));
    }

    if (allowedRoles.length === 0) {
      return next();
    }

    if (!allowedRoles.includes(req.user.role)) {
      logger.warn(`Access denied for user ${req.user.id} with role ${req.user.role}`, {
        requiredRoles: allowedRoles,
        userRole: req.user.role,
        path: req.originalUrl,
      });

      return next(new ForbiddenError('Insufficient permissions'));
    }

    next();
  };
}

function requirePermission(action, resource) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required'));
    }

    if (req.user.role === 'super_admin') {
      return next();
    }

    const requiredPermission = `${action}:${resource}`;

    if (!req.user.permissions.includes(requiredPermission)) {
      logger.warn(`Permission denied for user ${req.user.id}`, {
        required: requiredPermission,
        userPermissions: req.user.permissions,
      });

      return next(new ForbiddenError(`Missing permission: ${requiredPermission}`));
    }

    next();
  };
}

module.exports = { authenticate, authorize, requirePermission };
