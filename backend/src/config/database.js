const { Sequelize } = require('sequelize');
const { logger } = require('../shared/logger');

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  database: process.env.DB_NAME || 'tms_enterprise',
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  dialect: 'mysql',
  pool: {
    max: parseInt(process.env.DB_POOL_MAX, 10) || 10,
    min: parseInt(process.env.DB_POOL_MIN, 10) || 0,
    acquire: parseInt(process.env.DB_POOL_ACQUIRE, 10) || 30000,
    idle: parseInt(process.env.DB_POOL_IDLE, 10) || 10000,
  },
  logging: process.env.NODE_ENV === 'development'
    ? (msg) => logger.debug(msg)
    : false,
  define: {
    timestamps: true,
    paranoid: true,
    underscored: true,
    freezeTableName: false,
    charset: 'utf8mb4',
    collate: 'utf8mb4_unicode_ci',
  },
  dialectOptions: {
    dateStrings: true,
    typeCast: true,
  },
};

const sequelize = new Sequelize(config);

async function testConnection() {
  try {
    await sequelize.authenticate();
    return true;
  } catch (error) {
    logger.error('Unable to connect to the database:', error);
    throw error;
  }
}

async function closeConnection() {
  try {
    await sequelize.close();
    logger.info('Database connection closed');
  } catch (error) {
    logger.error('Error closing database connection:', error);
  }
}

module.exports = {
  sequelize,
  testConnection,
  closeConnection,
};
