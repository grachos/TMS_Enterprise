const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const slowDown = require('express-slow-down');
const hpp = require('hpp');
const { configureRoutes } = require('./presentation/routes');
const { errorHandler } = require('./presentation/middlewares/errorHandler');
const { requestLogger } = require('./presentation/middlewares/requestLogger');
const { sanitizeInput } = require('./presentation/middlewares/security.middleware');
const { logger } = require('./shared/logger');

function createApp() {
  const app = express();

  // ==============================
  // SECURITY HEADERS
  // ==============================
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        imgSrc: ["'self'", 'data:', 'https://*.tile.openstreetmap.org'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        connectSrc: ["'self'"],
        frameSrc: ["'none'"],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: [],
      },
    },
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    xFrameOptions: { action: 'deny' },
  }));

  // ==============================
  // CORS
  // ==============================
  app.use(cors({
    origin: process.env.CORS_ORIGIN
      ? process.env.CORS_ORIGIN.split(',')
      : ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token'],
    exposedHeaders: ['X-RateLimit-Remaining'],
    maxAge: 86400,
  }));

  // ==============================
  // RATE LIMITING + SLOW DOWN
  // ==============================
  app.use(rateLimit({
    windowMs: 60000,
    max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: true,
      message: 'Too many requests, please try again later.',
      code: 'RATE_LIMIT_EXCEEDED',
    },
  }));

  app.use('/api/v1/auth', slowDown({
    windowMs: 15 * 60 * 1000,
    delayAfter: 5,
    delayMs: () => 500,
    maxDelayMs: 3000,
    validate: { delayMs: false },
  }));

  // ==============================
  // PARAMETER POLLUTION PROTECTION
  // ==============================
  app.use(hpp({
    whitelist: ['estado', 'page', 'limit', 'sort', 'order'],
  }));

  // ==============================
  // COMPRESSION
  // ==============================
  app.use(compression({
    level: 6,
    threshold: 1024,
    filter: (req, res) => {
      if (req.headers['x-no-compression']) return false;
      return compression.filter(req, res);
    },
  }));

  // ==============================
  // BODY PARSING + SANITIZATION
  // ==============================
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use(cookieParser());
  app.use(sanitizeInput);

  // ==============================
  // LOGGING
  // ==============================
  if (process.env.NODE_ENV !== 'test') {
    app.use(morgan('combined', {
      stream: { write: (message) => logger.info(message.trim()) },
    }));
  }
  app.use(requestLogger);

  // ==============================
  // STATIC FILES
  // ==============================
  app.use('/uploads', express.static('uploads', {
    maxAge: '1d',
    etag: true,
    lastModified: true,
    setHeaders: (res) => {
      res.set('X-Content-Type-Options', 'nosniff');
    },
  }));

  // ==============================
  // HEALTH CHECK (before routes to avoid auth)
  // ==============================
  app.get('/api/v1/health', (req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      version: '1.0.0',
    });
  });

  // ==============================
  // API ROUTES
  // ==============================
  app.use('/api/v1', configureRoutes());

  // ==============================
  // 404 HANDLER
  // ==============================
  app.use((req, res) => {
    res.status(404).json({
      error: true,
      message: `Route ${req.method} ${req.originalUrl} not found`,
      code: 'NOT_FOUND',
    });
  });

  // ==============================
  // ERROR HANDLER
  // ==============================
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
