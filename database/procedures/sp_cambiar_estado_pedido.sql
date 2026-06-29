-- ============================================================
-- PROCEDURE: sp_cambiar_estado_pedido
-- PURPOSE: Centraliza la máquina de estados del módulo Pedidos.
--           Cada transición solo se ejecuta si el usuario posee
--           el permiso correspondiente (validado desde Node.js).
--           El procedure realiza la validación de transición y
--           efectos secundarios (fechas, auditoría).
-- ============================================================
-- Transiciones permitidas:
--   borrador            → pendiente_aprobacion  (enviar)
--   pendiente_aprobacion → aprobado              (aprobar)
--   aprobado            → en_ejecucion           (ejecutar)
--   en_ejecucion        → completado             (completar)
--   completado          → cerrado                (cerrar)
--   [cualquiera]        → anulado                (anular)
-- ============================================================
DROP PROCEDURE IF EXISTS sp_cambiar_estado_pedido;

DELIMITER //

CREATE PROCEDURE sp_cambiar_estado_pedido(
    IN p_pedido_id      CHAR(36),
    IN p_nuevo_estado   VARCHAR(30),
    IN p_usuario_id     CHAR(36),
    IN p_motivo         TEXT
)
BEGIN
    DECLARE v_estado_actual  VARCHAR(30);
    DECLARE v_consecutivo    VARCHAR(30);
    DECLARE v_cliente_id     CHAR(36);
    DECLARE v_transicion_val INT DEFAULT 0;

    -- 1. Obtener datos actuales del pedido
    SELECT estado, consecutivo, cliente_id
      INTO v_estado_actual, v_consecutivo, v_cliente_id
      FROM pedidos
     WHERE id = p_pedido_id AND deleted_at IS NULL;

    -- 2. Validar que el pedido existe
    IF v_estado_actual IS NULL THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Pedido no encontrado',
                MYSQL_ERRNO = 404;
    END IF;

    -- 3. Validar transición según máquina de estados
    SET v_transicion_val = CASE
        WHEN v_estado_actual = 'borrador'               AND p_nuevo_estado = 'pendiente_aprobacion' THEN 1
        WHEN v_estado_actual = 'pendiente_aprobacion'    AND p_nuevo_estado = 'aprobado'             THEN 1
        WHEN v_estado_actual = 'aprobado'                AND p_nuevo_estado = 'en_ejecucion'         THEN 1
        WHEN v_estado_actual = 'en_ejecucion'            AND p_nuevo_estado = 'completado'           THEN 1
        WHEN v_estado_actual = 'completado'              AND p_nuevo_estado = 'cerrado'              THEN 1
        WHEN p_nuevo_estado = 'anulado'                                                            THEN 1
        ELSE 0
    END;

    IF v_transicion_val = 0 THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = CONCAT(
                'Transición inválida: ', v_estado_actual, ' → ', p_nuevo_estado
            ),
            MYSQL_ERRNO = 400;
    END IF;

    -- 4. Ejecutar la transición con efectos secundarios
    UPDATE pedidos
       SET estado             = p_nuevo_estado,
           updated_at         = NOW(),

           -- Al aprobar se registra quién y cuándo
           aprobado_por       = CASE WHEN p_nuevo_estado = 'aprobado'  THEN p_usuario_id ELSE aprobado_por END,
           fecha_aprobacion   = CASE WHEN p_nuevo_estado = 'aprobado'  THEN NOW()         ELSE fecha_aprobacion END,

           -- Al anular se guarda el motivo
           motivo_anulacion   = CASE WHEN p_nuevo_estado = 'anulado'   THEN COALESCE(p_motivo, motivo_anulacion) ELSE motivo_anulacion END,

           -- Concatenar motivo en notas si se anula
           notas              = CASE
                                    WHEN p_nuevo_estado = 'anulado' AND p_motivo IS NOT NULL
                                    THEN CONCAT(COALESCE(notas, ''), CHAR(10), 'Anulación: ', p_motivo)
                                    ELSE notas
                                END
     WHERE id = p_pedido_id;

END//

DELIMITER ;
