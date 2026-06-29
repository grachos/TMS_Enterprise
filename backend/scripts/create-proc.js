const { sequelize } = require('../src/config/database');

async function createProc() {
  await sequelize.query('DROP PROCEDURE IF EXISTS sp_cambiar_estado_pedido');

  await sequelize.query(`
    CREATE PROCEDURE sp_cambiar_estado_pedido(
        IN p_pedido_id      CHAR(36),
        IN p_nuevo_estado   VARCHAR(30),
        IN p_usuario_id     CHAR(36),
        IN p_motivo         TEXT
    )
    BEGIN
        DECLARE v_estado_actual  VARCHAR(30);
        DECLARE v_cliente_id     CHAR(36);
        DECLARE v_notas          TEXT;
        DECLARE v_error_msg      VARCHAR(255);

        SELECT estado, cliente_id, notas
          INTO v_estado_actual, v_cliente_id, v_notas
          FROM pedidos
         WHERE id = p_pedido_id AND deleted_at IS NULL;

        IF v_estado_actual IS NULL THEN
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Pedido no encontrado';
        END IF;

        IF NOT (
            (v_estado_actual = 'borrador'               AND p_nuevo_estado = 'pendiente_aprobacion') OR
            (v_estado_actual = 'pendiente_aprobacion'    AND p_nuevo_estado = 'aprobado')             OR
            (v_estado_actual = 'aprobado'                AND p_nuevo_estado = 'en_ejecucion')         OR
            (v_estado_actual = 'en_ejecucion'            AND p_nuevo_estado = 'completado')           OR
            (v_estado_actual = 'completado'              AND p_nuevo_estado = 'cerrado')              OR
            (p_nuevo_estado = 'anulado')
        ) THEN
            SET v_error_msg = CONCAT('Transicion invalida: ', v_estado_actual, ' -> ', p_nuevo_estado);
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = v_error_msg;
        END IF;

        IF p_nuevo_estado = 'anulado' AND p_motivo IS NOT NULL THEN
            SET v_notas = CONCAT(COALESCE(v_notas, ''), CHAR(10), 'Anulacion: ', p_motivo);
        END IF;

        UPDATE pedidos
           SET estado           = p_nuevo_estado,
               updated_at       = NOW(),
               aprobado_por     = IF(p_nuevo_estado = 'aprobado', p_usuario_id, aprobado_por),
               fecha_aprobacion = IF(p_nuevo_estado = 'aprobado', NOW(), fecha_aprobacion),
               motivo_anulacion = IF(p_nuevo_estado = 'anulado', p_motivo, motivo_anulacion),
               notas            = IF(p_nuevo_estado = 'anulado' AND p_motivo IS NOT NULL, v_notas, notas)
         WHERE id = p_pedido_id;
    END
  `);

  console.log('Procedure sp_cambiar_estado_pedido created');
  await sequelize.close();
}

createProc().catch(e => { console.error('Error:', e.message); process.exit(1); });
