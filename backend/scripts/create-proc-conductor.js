require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const { sequelize } = require('../src/config/database');
const { logger } = require('../src/shared/logger');

const sql = `
CREATE OR REPLACE PROCEDURE sp_actualizar_conductor(
    IN p_conductor_id CHAR(36),
    IN p_nombres VARCHAR(150),
    IN p_apellidos VARCHAR(150),
    IN p_telefono VARCHAR(50),
    IN p_celular VARCHAR(50),
    IN p_email VARCHAR(200),
    IN p_direccion VARCHAR(300),
    IN p_licencia_conduccion VARCHAR(30),
    IN p_categoria_licencia VARCHAR(10),
    IN p_fecha_vencimiento_licencia DATE,
    IN p_fecha_examen_medico DATE,
    IN p_fecha_vencimiento_curso DATE,
    IN p_numero_interno VARCHAR(30),
    IN p_observaciones TEXT,
    IN p_activo BOOLEAN,
    IN p_usuario_id CHAR(36)
)
BEGIN
    DECLARE v_tercero_id CHAR(36);
    DECLARE v_nombre_completo VARCHAR(300);

    SELECT tercero_id INTO v_tercero_id
    FROM conductores
    WHERE id = p_conductor_id AND deleted_at IS NULL;

    IF v_tercero_id IS NULL THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Conductor no encontrado';
    END IF;

    SET v_nombre_completo = TRIM(CONCAT(
        COALESCE(p_nombres, ''),
        ' ',
        COALESCE(p_apellidos, '')
    ));

    UPDATE terceros
    SET
        nombre_completo = CASE WHEN p_nombres IS NOT NULL OR p_apellidos IS NOT NULL
                              THEN v_nombre_completo ELSE nombre_completo END,
        telefono = COALESCE(p_telefono, telefono),
        celular = COALESCE(p_celular, celular),
        email = COALESCE(p_email, email),
        direccion = COALESCE(p_direccion, direccion),
        updated_at = NOW()
    WHERE id = v_tercero_id AND deleted_at IS NULL;

    UPDATE conductores
    SET
        licencia_conduccion = COALESCE(p_licencia_conduccion, licencia_conduccion),
        categoria_licencia = COALESCE(p_categoria_licencia, categoria_licencia),
        fecha_vencimiento_licencia = COALESCE(p_fecha_vencimiento_licencia, fecha_vencimiento_licencia),
        fecha_examen_medico = COALESCE(p_fecha_examen_medico, fecha_examen_medico),
        fecha_vencimiento_curso = COALESCE(p_fecha_vencimiento_curso, fecha_vencimiento_curso),
        numero_interno = COALESCE(p_numero_interno, numero_interno),
        observaciones = COALESCE(p_observaciones, observaciones),
        activo = CASE WHEN p_activo IS NOT NULL THEN p_activo ELSE activo END,
        updated_at = NOW()
    WHERE id = p_conductor_id AND deleted_at IS NULL;
END
`;

async function main() {
  try {
    await sequelize.authenticate();
    logger.info('DB connected');
    await sequelize.query(sql);
    logger.info('Stored procedure sp_actualizar_conductor created');
    process.exit(0);
  } catch (err) {
    logger.error('Error: ' + (err.original?.sqlMessage || err.message));
    process.exit(1);
  }
}

main();
