const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('tms_enterprise', 'root', '', {
  host: 'localhost', port: 3307, dialect: 'mysql', logging: false,
});

(async () => {
  const [users] = await sequelize.query("SELECT id FROM usuarios WHERE email = 'admin@tms.com'");
  if (users.length > 0) {
    console.log('User already exists:', users[0].id);
    await sequelize.close();
    return;
  }

  const [roles] = await sequelize.query("SELECT id, nombre FROM roles WHERE codigo = 'super_admin'");
  let rolId;
  if (roles.length === 0) {
    rolId = uuidv4();
    await sequelize.query(
      'INSERT INTO roles (id, codigo, nombre, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())',
      { replacements: [rolId, 'super_admin', 'Super Administrador'] }
    );
    console.log('Created role:', rolId);
  } else {
    rolId = roles[0].id;
    console.log('Using role:', roles[0].nombre);
  }

  const hash = await bcrypt.hash('admin123', 10);
  const userId = uuidv4();
  await sequelize.query(
    `INSERT INTO usuarios (id, email, password, nombre, apellido, rol_id, activo, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, 1, NOW(), NOW())`,
    { replacements: [userId, 'admin@tms.com', hash, 'Admin', 'Sistema', rolId] }
  );
  console.log('User created: admin@tms.com / admin123');
  await sequelize.close();
})().catch(e => { console.log('ERROR:', e.message); process.exit(1); });
