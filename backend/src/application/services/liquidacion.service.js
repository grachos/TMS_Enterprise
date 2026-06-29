const { NotFoundError, BusinessError } = require('../../shared/errors/AppError');
const { logger } = require('../../shared/logger');
const BaseService = require('./base.service');

class LiquidacionService extends BaseService {
  constructor() {
    super('Liquidacion');
  }

  async crearDesdeCumplido(cumplidoId, userId) {
    const { Liquidacion, Cumplido, Remesa, Anticipo, Tarifa } = require('../../infrastructure/database/models');
    const { generarConsecutivo } = require('../../shared/utils/consecutivo');

    const cumplido = await Cumplido.findByPk(cumplidoId, {
      include: [{ association: 'remesa', include: ['pedido'] }],
    });
    if (!cumplido) throw new NotFoundError('Cumplido');

    const remesa = cumplido.remesa;
    if (!remesa) throw new NotFoundError('Remesa asociada al cumplido');

    const liquidacionExistente = await Liquidacion.findOne({
      where: { cumplido_id: cumplidoId, deletedAt: null },
    });
    if (liquidacionExistente) {
      throw new BusinessError('Ya existe una liquidación para este cumplido');
    }

    // Calcular flete base desde tarifa del pedido o valor declarado
    const fleteBase = parseFloat(remesa.valor_declarado || 0) * 0.85; // Ejemplo: 85% del valor declarado

    // Calcular anticipos realizados
    const anticipos = await Anticipo.findAll({
      where: { manifiesto_id: remesa.manifiesto_id, estado: 'desembolsado' },
    });
    const totalAnticipos = anticipos.reduce((sum, a) => sum + parseFloat(a.valor_aprobado || 0), 0);

    // Calcular descuentos y retenciones
    const retefuente = fleteBase * 0.035; // 3.5%
    const reteica = fleteBase * 0.005; // 0.5%

    const serviciosEspeciales = 0; // Se calcularía desde servicios_especiales
    const sobrecostos = 0;
    const descuentos = 0;

    const subtotal = fleteBase + serviciosEspeciales + sobrecostos - descuentos;
    const totalPagar = subtotal - totalAnticipos - retefuente - reteica;

    const consecutivo = await generarConsecutivo(remesa.agencia_id, 'liquidaciones');

    const liquidacion = await Liquidacion.create({
      agencia_id: remesa.agencia_id,
      consecutivo,
      cumplido_id: cumplidoId,
      remesa_id: remesa.id,
      manifiesto_id: remesa.manifiesto_id,
      transportador_id: remesa.conductor_id, // o el transportador real
      flete_base: fleteBase,
      servicios_especiales: serviciosEspeciales,
      sobrecostos,
      anticipos_descontar: totalAnticipos,
      descuentos,
      retefuente,
      reteica,
      otros_descuentos: 0,
      subtotal,
      total_pagar: totalPagar,
      kilometros_planificados: 0,
      kilometros_reales: 0,
      estado: 'borrador',
      creado_por: userId,
    });

    await remesa.update({ estado: 'liquidado' });

    logger.info(`Liquidación creada: ${liquidacion.consecutivo}`, {
      remesaId: remesa.id,
      totalPagar,
      userId,
    });

    return liquidacion;
  }

  async aprobar(id, userId) {
    const { Liquidacion } = require('../../infrastructure/database/models');
    const liquidacion = await Liquidacion.findByPk(id);
    if (!liquidacion) throw new NotFoundError('Liquidación');
    if (liquidacion.estado !== 'pendiente_aprobacion') {
      throw new BusinessError('La liquidación debe estar pendiente de aprobación');
    }

    await liquidacion.update({
      estado: 'aprobada',
      aprobado_por: userId,
      fecha_aprobacion: new Date(),
    });

    logger.info(`Liquidación aprobada: ${liquidacion.consecutivo}`, { userId });
    return liquidacion;
  }

  async listByFilters(filters = {}) {
    const { Liquidacion } = require('../../infrastructure/database/models');
    const { Op } = require('sequelize');
    const where = { deletedAt: null };

    if (filters.agencia_id) where.agencia_id = filters.agencia_id;
    if (filters.estado) where.estado = filters.estado;
    if (filters.transportador_id) where.transportador_id = filters.transportador_id;

    const page = parseInt(filters.page, 10) || 1;
    const limit = parseInt(filters.limit, 10) || 10;
    const offset = (page - 1) * limit;

    const { rows, count } = await Liquidacion.findAndCountAll({
      where,
      include: [
        { association: 'remesa' },
        { association: 'cumplido' },
      ],
      order: [['created_at', 'DESC']],
      limit,
      offset,
    });

    return { data: rows, meta: { total: count, page, limit, pages: Math.ceil(count / limit) } };
  }
}

module.exports = new LiquidacionService();
