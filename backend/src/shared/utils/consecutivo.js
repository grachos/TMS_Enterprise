const { sequelize } = require('../../config/database');
const { logger } = require('../logger');

async function generarConsecutivo(agenciaId, modulo) {
  try {
    const anio = new Date().getFullYear();

    const [result] = await sequelize.query(
      `SELECT prefijo, ultimo_numero, longitud
       FROM consecutivos
       WHERE agencia_id = ? AND modulo = ? AND anio = ?
       FOR UPDATE`,
      {
        replacements: [agenciaId, modulo, anio],
        type: sequelize.QueryTypes.SELECT,
      }
    );

    if (!result) {
      throw new Error(`No se encontró configuración de consecutivo para ${modulo}/${anio}`);
    }

    const nuevoNumero = result.ultimo_numero + 1;

    await sequelize.query(
      `UPDATE consecutivos
       SET ultimo_numero = ?
       WHERE agencia_id = ? AND modulo = ? AND anio = ?`,
      {
        replacements: [nuevoNumero, agenciaId, modulo, anio],
      }
    );

    const consecutivo = `${result.prefijo}-${anio}-${String(nuevoNumero).padStart(result.longitud, '0')}`;

    return consecutivo;
  } catch (error) {
    logger.error('Error generando consecutivo:', error);
    throw error;
  }
}

module.exports = { generarConsecutivo };
