const { Op } = require('sequelize');
const { NotFoundError, BusinessError } = require('../../shared/errors/AppError');
const { logger } = require('../../shared/logger');
const BaseService = require('./base.service');

class PedidoService extends BaseService {
  constructor() {
    super('Pedido');
  }

  async create(data, userId) {
    const { Pedido, PedidoTarifa, Cliente } = require('../../infrastructure/database/models');
    const { generarConsecutivo } = require('../../shared/utils/consecutivo');

    const cliente = await Cliente.findByPk(data.cliente_id);
    if (!cliente) throw new NotFoundError('Cliente');

    const consecutivo = await generarConsecutivo(data.agencia_id, 'pedidos');

    const pedido = await Pedido.create({
      agencia_id: data.agencia_id,
      consecutivo,
      cliente_id: data.cliente_id,
      origen_id: data.origen_id,
      destino_id: data.destino_id,
      fecha_pedido: data.fecha_pedido || new Date().toISOString().split('T')[0],
      fecha_requerida: data.fecha_requerida,
      tipo_servicio_id: data.tipo_servicio_id,
      tipo_operacion_id: data.tipo_operacion_id,
      tipo_carga_id: data.tipo_carga_id,
      subtotal: data.subtotal || 0,
      iva: data.iva || 0,
      total: data.total || 0,
      notas: data.notas,
      estado: 'borrador',
      creado_por: userId,
    });

    if (data.tarifas && data.tarifas.length > 0) {
      const tarifas = data.tarifas.map((t) => ({
        pedido_id: pedido.id,
        tarifa_id: t.tarifa_id,
        valor_flete: t.valor_flete,
      }));
      await PedidoTarifa.bulkCreate(tarifas);
    }

    logger.info(`Pedido creado: ${pedido.consecutivo}`, { pedidoId: pedido.id, userId });
    return this.findById(pedido.id);
  }

  async update(id, data, userId) {
    const { Pedido, PedidoTarifa } = require('../../infrastructure/database/models');
    const pedido = await Pedido.findByPk(id);
    if (!pedido) throw new NotFoundError('Pedido');

    if (!['borrador', 'pendiente_aprobacion'].includes(pedido.estado)) {
      throw new BusinessError(`No se puede modificar un pedido en estado ${pedido.estado}`);
    }

    await pedido.update({
      fecha_requerida: data.fecha_requerida,
      destino_id: data.destino_id,
      tipo_servicio_id: data.tipo_servicio_id,
      tipo_operacion_id: data.tipo_operacion_id,
      tipo_carga_id: data.tipo_carga_id,
      subtotal: data.subtotal,
      iva: data.iva,
      total: data.total,
      notas: data.notas,
    });

    if (data.tarifas) {
      await PedidoTarifa.destroy({ where: { pedido_id: id } });
      const tarifas = data.tarifas.map((t) => ({
        pedido_id: id,
        tarifa_id: t.tarifa_id,
        valor_flete: t.valor_flete,
      }));
      await PedidoTarifa.bulkCreate(tarifas);
    }

    logger.info(`Pedido actualizado: ${pedido.consecutivo}`, { pedidoId: id, userId });
    return this.findById(id);
  }

  async cambiarEstado(id, nuevoEstado, userId, motivo) {
    const { sequelize } = require('../../config/database');
    try {
      await sequelize.query('CALL sp_cambiar_estado_pedido(:pedido_id, :nuevo_estado, :usuario_id, :motivo)', {
        replacements: {
          pedido_id: id,
          nuevo_estado: nuevoEstado,
          usuario_id: userId,
          motivo: motivo || null,
        },
      });
      logger.info(`Pedido cambio estado: ${id} → ${nuevoEstado}`, { pedidoId: id, userId });
      return this.findById(id);
    } catch (err) {
      const msg = err.original?.sqlMessage || err.message || 'Error al cambiar estado';
      if (msg.includes('Transición inválida') || msg.includes('no encontrado')) {
        throw new BusinessError(msg);
      }
      throw err;
    }
  }

  async anular(id, motivo, userId) {
    return this.cambiarEstado(id, 'anulado', userId, motivo);
  }

  async findByFilters(filters = {}) {
    const { Pedido, PedidoTarifa } = require('../../infrastructure/database/models');
    const where = { deletedAt: null };

    if (filters.agencia_id && filters.agencia_id !== 'undefined' && filters.agencia_id !== 'null') where.agencia_id = filters.agencia_id;
    if (filters.cliente_id) where.cliente_id = filters.cliente_id;
    if (filters.estado) where.estado = filters.estado;
    if (filters.origen_id) where.origen_id = filters.origen_id;
    if (filters.destino_id) where.destino_id = filters.destino_id;
    if (filters.fecha_desde || filters.fecha_hasta) {
      where.fecha_pedido = {};
      if (filters.fecha_desde) where.fecha_pedido[Op.gte] = filters.fecha_desde;
      if (filters.fecha_hasta) where.fecha_pedido[Op.lte] = filters.fecha_hasta;
    }
    if (filters.search) {
      where[Op.or] = [
        { consecutivo: { [Op.like]: `%${filters.search}%` } },
      ];
    }

    const page = parseInt(filters.page, 10) || 1;
    const limit = parseInt(filters.limit, 10) || 10;
    const offset = (page - 1) * limit;

    const { rows, count } = await Pedido.findAndCountAll({
      where,
      include: [
        { association: 'cliente' },
      ],
      order: [['created_at', 'DESC']],
      limit,
      offset,
    });

    return {
      data: rows,
      meta: {
        total: count,
        page,
        limit,
        pages: Math.ceil(count / limit),
      },
    };
  }

  async getEstadisticas(agenciaId) {
    const { Pedido } = require('../../infrastructure/database/models');

    const [borradores, pendientes, activos, completadosHoy, anulados] = await Promise.all([
      Pedido.count({ where: { agencia_id: agenciaId, estado: 'borrador', deletedAt: null } }),
      Pedido.count({ where: { agencia_id: agenciaId, estado: 'pendiente_aprobacion', deletedAt: null } }),
      Pedido.count({ where: { agencia_id: agenciaId, estado: { [Op.in]: ['aprobado', 'en_ejecucion'] }, deletedAt: null } }),
      Pedido.count({ where: { agencia_id: agenciaId, estado: 'completado', deletedAt: null, updated_at: { [Op.gte]: new Date(new Date().setHours(0, 0, 0, 0)) } } }),
      Pedido.count({ where: { agencia_id: agenciaId, estado: 'anulado', deletedAt: null } }),
    ]);

    return { borradores, pendientes, activos, completadosHoy, anulados };
  }
}

module.exports = new PedidoService();
