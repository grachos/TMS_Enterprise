const mysql = require('mysql2/promise');

(async () => {
  const conn = await mysql.createConnection({ host: 'localhost', port: 3307, user: 'root', password: '' });
  await conn.query('DROP DATABASE IF EXISTS tms_enterprise');
  await conn.query('CREATE DATABASE tms_enterprise CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
  console.log('Database reset complete');
  await conn.end();
})();
