const { Sequelize } = require('sequelize');
const s = new Sequelize('tms_enterprise', 'root', '', { host: 'localhost', port: 3307, dialect: 'mysql', logging: false });

(async () => {
  const [tables] = await s.query('SHOW TABLES');
  for (const t of tables) {
    const name = Object.values(t)[0];
    if (name === 'sequelizemeta') continue;
    const [cols] = await s.query('SHOW COLUMNS FROM `' + name + '`');
    const hasCreated = cols.some(c => c.Field === 'created_at');
    const hasUpdated = cols.some(c => c.Field === 'updated_at');
    const hasDeleted = cols.some(c => c.Field === 'deleted_at');
    if (hasCreated && !hasUpdated) console.log(name + ': MISSING updated_at');
    if (hasCreated && !hasDeleted) console.log(name + ': MISSING deleted_at');
    if (hasUpdated && !hasCreated) console.log(name + ': MISSING created_at');
  }
  await s.close();
})();
