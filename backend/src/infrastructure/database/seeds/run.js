const { sequelize } = require('../../../config/database');
const { v4: uuidv4 } = require('uuid');
const { logger } = require('../../../shared/logger');
const path = require('path');
const fs = require('fs');

// ─── DEFINICIÓN DE PERMISOS POR MÓDULO Y ROL ───
// Cada módulo puede tener varias acciones asignables a roles.
// nivel_minimo = nivel de rol mínimo que obtiene el permiso.

const PERMISSION_MATRIX = {
  dashboard:   { acciones: ['VER'],                                niveles: { super_admin:1, admin:1, comercial:1, despachador:1, operaciones:1, facturacion:1, contabilidad:1, tesoreria:1, gerencia:1, auditor:1, cliente:1, conductor:1 } },
  tarifas:     { acciones: ['VER','CREAR','EDITAR','ELIMINAR','IMPRIMIR','EXPORTAR'], niveles: { super_admin:1, admin:1, comercial:1, gerencia:1 } },
  tarifas_especiales: { acciones: ['VER','CREAR','EDITAR','ELIMINAR'],               niveles: { super_admin:1, admin:1, comercial:1, gerencia:1 } },
  cotizaciones:{ acciones: ['VER','CREAR','EDITAR','ELIMINAR','APROBAR','ANULAR','IMPRIMIR','EXPORTAR'], niveles: { super_admin:1, admin:1, comercial:1, gerencia:1 } },
  pedidos:     { acciones: ['VER','CREAR','EDITAR','ELIMINAR','ENVIAR','APROBAR','EJECUTAR','COMPLETAR','CERRAR','ANULAR','IMPRIMIR','EXPORTAR'], niveles: { super_admin:1, admin:1, comercial:1, despachador:1, operaciones:1, gerencia:1 } },
  clientes:    { acciones: ['VER','CREAR','EDITAR','ELIMINAR'],                      niveles: { super_admin:1, admin:1, comercial:1, gerencia:1 } },
  conductores: { acciones: ['VER','CREAR','EDITAR','ELIMINAR'],                      niveles: { super_admin:1, admin:1, operaciones:1, gerencia:1 } },
  vehiculos:   { acciones: ['VER','CREAR','EDITAR','ELIMINAR'],                      niveles: { super_admin:1, admin:1, operaciones:1, gerencia:1 } },
  ordenes_cargue: { acciones: ['VER','CREAR','EDITAR','ELIMINAR','ANULAR'],           niveles: { super_admin:1, admin:1, despachador:1, operaciones:1 } },
  remesas:     { acciones: ['VER','CREAR','EDITAR','ELIMINAR','APROBAR','ANULAR','IMPRIMIR','EXPORTAR'], niveles: { super_admin:1, admin:1, despachador:1, operaciones:1, comercial:1, gerencia:1 } },
  manifiestos: { acciones: ['VER','CREAR','EDITAR','ELIMINAR','CERRAR','ANULAR','IMPRIMIR','EXPORTAR'], niveles: { super_admin:1, admin:1, despachador:1, operaciones:1, gerencia:1 } },
  control_trafico: { acciones: ['VER','CREAR','EDITAR'],                              niveles: { super_admin:1, admin:1, despachador:1, operaciones:1 } },
  cumplidos:   { acciones: ['VER','CREAR','EDITAR','ELIMINAR','APROBAR','ANULAR'],    niveles: { super_admin:1, admin:1, operaciones:1, contabilidad:1 } },
  anticipos:   { acciones: ['VER','CREAR','EDITAR','ELIMINAR','APROBAR','ANULAR'],    niveles: { super_admin:1, admin:1, tesoreria:1, gerencia:1 } },
  liquidaciones:{ acciones: ['VER','CREAR','EDITAR','ELIMINAR','APROBAR','CERRAR','ANULAR'], niveles: { super_admin:1, admin:1, contabilidad:1, gerencia:1 } },
  facturacion: { acciones: ['VER','CREAR','EDITAR','ELIMINAR','ANULAR','IMPRIMIR','EXPORTAR'], niveles: { super_admin:1, admin:1, facturacion:1, gerencia:1 } },
  notas_contables: { acciones: ['VER','CREAR','EDITAR','ELIMINAR','ANULAR'],          niveles: { super_admin:1, admin:1, contabilidad:1 } },
  pagos:       { acciones: ['VER','CREAR','EDITAR','ELIMINAR','APROBAR','ANULAR'],    niveles: { super_admin:1, admin:1, tesoreria:1, gerencia:1 } },
  informes:    { acciones: ['VER','EXPORTAR'],                                        niveles: { super_admin:1, admin:1, gerencia:1, auditor:1, comercial:1, facturacion:1, contabilidad:1 } },
  indicadores: { acciones: ['VER','EXPORTAR'],                                        niveles: { super_admin:1, admin:1, gerencia:1, auditor:1 } },
  usuarios:    { acciones: ['VER','CREAR','EDITAR','ELIMINAR'],                       niveles: { super_admin:1, admin:1 } },
  roles:       { acciones: ['VER','CREAR','EDITAR','ELIMINAR'],                       niveles: { super_admin:1, admin:1 } },
  configuracion:{ acciones: ['VER','EDITAR'],                                          niveles: { super_admin:1, admin:1 } },
  mintransporte:{ acciones: ['VER','CREAR','EDITAR','EXPORTAR'],                      niveles: { super_admin:1, admin:1, operaciones:1 } },
  seguros:     { acciones: ['VER','CREAR','EDITAR'],                                  niveles: { super_admin:1, admin:1, operaciones:1 } },
  gestion_documental:{ acciones: ['VER','CREAR','EDITAR','ELIMINAR'],                 niveles: { super_admin:1, admin:1 } },
  portal_cliente:{ acciones: ['VER','CREAR'],                                          niveles: { super_admin:1, admin:1, cliente:1 } },
  portal_conductor:{ acciones: ['VER','CREAR'],                                        niveles: { super_admin:1, admin:1, conductor:1 } },
};

async function seedPermissions() {
  logger.info('Seeding permissions...');

  // 1. Create stored procedures from SQL files
  const proceduresDir = path.join(__dirname, '..', '..', '..', '..', 'database', 'procedures');
  if (fs.existsSync(proceduresDir)) {
    const files = fs.readdirSync(proceduresDir).filter(f => f.endsWith('.sql'));
    for (const file of files) {
      const procSql = fs.readFileSync(path.join(proceduresDir, file), 'utf8');
      try {
        await sequelize.query(procSql);
        logger.info(`Stored procedure created from: ${file}`);
      } catch (err) {
        logger.warn(`Stored procedure note (${file}): ${err.message}`);
      }
    }
  }

  // 2. Ensure new actions exist (ENVIAR, EJECUTAR, COMPLETAR)
  const newActions = [
    { codigo: 'ENVIAR',     nombre: 'Enviar a Aprobación' },
    { codigo: 'EJECUTAR',   nombre: 'Ejecutar' },
    { codigo: 'COMPLETAR',  nombre: 'Completar' },
  ];
  const [existingActions] = await sequelize.query("SELECT codigo FROM acciones");
  const existingCodes = new Set(existingActions.map(r => r.codigo));

  for (const a of newActions) {
    if (!existingCodes.has(a.codigo)) {
      await sequelize.query("INSERT INTO acciones (id, codigo, nombre) VALUES (?, ?, ?)", {
        replacements: [uuidv4(), a.codigo, a.nombre]
      });
      logger.info(`  + Accion creada: ${a.codigo}`);
    }
  }

  // 3. Get all modules and actions from DB
  const [modulos] = await sequelize.query("SELECT id, codigo FROM modulos WHERE activo = 1");
  const [acciones] = await sequelize.query("SELECT id, codigo FROM acciones");
  const [roles] = await sequelize.query("SELECT id, codigo FROM roles");

  const moduloMap = Object.fromEntries(modulos.map(m => [m.codigo, m.id]));
  const accionMap = Object.fromEntries(acciones.map(a => [a.codigo, a.id]));
  const roleMap = Object.fromEntries(roles.map(r => [r.codigo, r.id]));

  // 4. Clear existing permissions to re-seed cleanly
  await sequelize.query("DELETE FROM roles_permisos");
  await sequelize.query("DELETE FROM permisos");

  // 5. Create permissions and assign to roles
  let permCount = 0;
  let rolePermCount = 0;

  for (const [modCode, config] of Object.entries(PERMISSION_MATRIX)) {
    const modId = moduloMap[modCode];
    if (!modId) {
      logger.warn(`  Module not found: ${modCode}`);
      continue;
    }

    for (const accCodigo of config.acciones) {
      const accId = accionMap[accCodigo];
      if (!accId) {
        logger.warn(`  Action not found: ${accCodigo}`);
        continue;
      }

      const permCodigo = `${modCode}:${accCodigo.toLowerCase()}`;
      const permId = uuidv4();
      await sequelize.query(
        "INSERT INTO permisos (id, modulo_id, accion_id, codigo, descripcion) VALUES (?, ?, ?, ?, ?)",
        { replacements: [permId, modId, accId, permCodigo, `Permite ${accCodigo} en ${modCode}`] }
      );
      permCount++;

      // Assign to roles based on matrix
      for (const [roleCodigo, hasAccess] of Object.entries(config.niveles)) {
        if (!hasAccess) continue;
        const roleId = roleMap[roleCodigo];
        if (!roleId) continue;

        const rpId = uuidv4();
        await sequelize.query(
          "INSERT INTO roles_permisos (id, rol_id, permiso_id) VALUES (?, ?, ?)",
          { replacements: [rpId, roleId, permId] }
        );
        rolePermCount++;
      }
    }
  }

  logger.info(`  ${permCount} permissions created`);
  logger.info(`  ${rolePermCount} role-permission assignments created`);
}

async function run() {
  try {
    logger.info('Seed: Starting permission seeding...');
    await seedPermissions();
    logger.info('Seed: Completed successfully');
    process.exit(0);
  } catch (err) {
    logger.error('Seed failed:', err);
    process.exit(1);
  }
}

run();
