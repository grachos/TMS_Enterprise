require('dotenv').config();
const { createApp } = require('./src/app');
const { logger } = require('./src/shared/logger');
const { testConnection } = require('./src/config/database');

const PORT = process.env.PORT || 3000;
const ENV = process.env.NODE_ENV || 'development';

async function bootstrap() {
  try {
    await testConnection();
    logger.info('Database connection established successfully');

    const app = createApp();

    const server = app.listen(PORT, () => {
      logger.info(`TMS Enterprise API running on port ${PORT} [${ENV}]`);
      logger.info(`Health check: http://localhost:${PORT}/api/v1/health`);
    });

    const shutdown = (signal) => {
      logger.info(`${signal} received. Shutting down gracefully...`);
      server.close(() => {
        logger.info('HTTP server closed');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

    process.on('unhandledRejection', (reason) => {
      logger.error('Unhandled Rejection:', reason);
    });

    process.on('uncaughtException', (error) => {
      logger.error('Uncaught Exception:', error);
      process.exit(1);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

bootstrap();
