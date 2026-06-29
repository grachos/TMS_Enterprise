const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { doubleCsrf } = require('csrf-csrf');

// ==============================
// HELMET (Security Headers)
// ==============================
const securityHeaders = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      imgSrc: ["'self'", 'data:', 'https://*.tile.openstreetmap.org'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      connectSrc: ["'self'", 'https://api.mintransporte.gov.co'],
      frameSrc: ["'none'"],
      objectSrc: ["'none'"],
    },
  },
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  xFrameOptions: { action: 'deny' },
});

// ==============================
// RATE LIMITING
// ==============================
const globalRateLimit = rateLimit({
  windowMs: 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: true,
    message: 'Demasiadas solicitudes. Intenta de nuevo en un minuto.',
    code: 'RATE_LIMIT_EXCEEDED',
  },
});

const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: true,
    message: 'Demasiados intentos de inicio de sesión. Intenta de nuevo en 15 minutos.',
    code: 'AUTH_RATE_LIMIT_EXCEEDED',
  },
});

const apiRateLimit = rateLimit({
  windowMs: 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.user?.role === 'super_admin',
});

// ==============================
// CSRF PROTECTION
// ==============================
const {
  generateToken,
  doubleCsrfProtection,
} = doubleCsrf({
  getSecret: () => process.env.CSRF_SECRET || 'tms-csrf-secret-key',
  cookieName: 'x-csrf-token',
  cookieOptions: {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  },
  size: 64,
  getTokenFromRequest: (req) => req.headers['x-csrf-token'],
});

// ==============================
// INPUT SANITIZATION
// ==============================
const sanitizeInput = (req, res, next) => {
  if (req.body) {
    Object.keys(req.body).forEach((key) => {
      if (typeof req.body[key] === 'string') {
        req.body[key] = req.body[key]
          .replace(/[<>]/g, '')
          .trim();
      }
    });
  }
  next();
};

// ==============================
// FILE UPLOAD VALIDATION
// ==============================
const validateFileUpload = (req, res, next) => {
  const MAX_SIZE = 10 * 1024 * 1024;
  const ALLOWED_TYPES = [
    'image/jpeg', 'image/png', 'image/gif', 'application/pdf',
    'text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ];

  if (req.file) {
    if (req.file.size > MAX_SIZE) {
      return res.status(400).json({
        error: true,
        message: 'El archivo excede el tamaño máximo permitido (10MB)',
        code: 'FILE_TOO_LARGE',
      });
    }

    if (!ALLOWED_TYPES.includes(req.file.mimetype)) {
      return res.status(400).json({
        error: true,
        message: `Tipo de archivo no permitido: ${req.file.mimetype}`,
        code: 'INVALID_FILE_TYPE',
      });
    }
  }

  next();
};

// ==============================
// AUDIT LOGGING
// ==============================
const auditLog = (action) => async (req, res, next) => {
  const originalJson = res.json.bind(res);

  res.json = function (body) {
    if (res.statusCode >= 200 && res.statusCode < 300 && req.method !== 'GET') {
      const { Auditoria } = require('../../infrastructure/database/models');

      Auditoria.create({
        usuario_id: req.user?.id || null,
        tabla_afectada: req.baseUrl.split('/').pop(),
        registro_id: req.params?.id || null,
        accion: action || req.method,
        datos_anteriores: null,
        datos_nuevos: req.method === 'DELETE' ? null : req.body,
        direccion_ip: req.ip,
        user_agent: req.get('user-agent'),
      }).catch((err) => console.error('Audit log error:', err));
    }

    return originalJson(body);
  };

  next();
};

module.exports = {
  securityHeaders,
  globalRateLimit,
  authRateLimit,
  apiRateLimit,
  generateToken,
  doubleCsrfProtection,
  sanitizeInput,
  validateFileUpload,
  auditLog,
};
