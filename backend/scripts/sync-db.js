require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const { sequelize } = require('../src/infrastructure/database/models');
const { logger } = require('../src/shared/logger');

(async () => {
  try {
    logger.info('Sincronizando modelos con la base de datos...');
    await sequelize.sync({ alter: true });
    logger.info('Base de datos sincronizada correctamente');

    const seedScript = require('../src/infrastructure/database/seeds/run');
    if (typeof seedScript === 'function') {
      await seedScript();
    }

    logger.info('Seed data cargada');
    process.exit(0);
  } catch (e) {
    logger.error('Error:', e.message);
    process.exit(1);
  }
})();
