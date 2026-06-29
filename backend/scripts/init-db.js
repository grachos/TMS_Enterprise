const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 3307,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  });

  const dbName = process.env.DB_NAME || 'tms_enterprise';
  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await conn.query(`USE \`${dbName}\``);
  console.log('Database ready');

  const raw = fs.readFileSync(path.join(__dirname, '../../database/schema.sql'), 'utf8');

  const cleaned = raw
    .replace(/DELIMITER \/\/\s*/g, '')
    .replace(/\s*\/\/\s*DELIMITER\s*;/g, '')
    .replace(/\s*\/\/\s*$/gm, ';');

  const statements = cleaned.split(';').map(s => s.trim()).filter(s => s.length > 0);

  let ok = 0, fail = 0;
  for (const stmt of statements) {
    try {
      await conn.query(stmt);
      ok++;
    } catch (e) {
      fail++;
      if (e.errno !== 1050 && e.errno !== 1061 && e.errno !== 1062 && !stmt.startsWith('--')) {
        console.log(`  SKIP: ${e.message.substring(0, 120)}`);
      }
    }
  }
  console.log(`Schema: ${ok} statements OK, ${fail} skipped (duplicates/unsupported)`);
  await conn.end();
  console.log('Done');
})();
