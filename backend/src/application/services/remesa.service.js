const { Op } = require('sequelize');
const { NotFoundError, BusinessError, ValidationError } = require('../../shared/errors/AppError');
const { logger } = require('../../shared/logger');
const BaseService = require('./base.service');

class RemesaService extends BaseService {
  constructor() {
    super('Remesa');
  }

  async create(data, userId) {
    const { Remesa, RemesaRemision, Cliente, Vehiculo, Conductor } = require('../../infrastructure/database/models');
    const { generarConsecutivo } = require('../../shared/utils/consecutivo');

    const cliente = await Cliente.findByPk(data.cliente_id);
    if (!cliente) throw new NotFoundError('Cliente');

    if (data.vehiculo_id) {
      const vehiculo = await Vehiculo.findByPk(data.vehiculo_id);
      if (!vehiculo) throw new NotFoundError('Vehículo');
      if (!vehiculo.activo) throw new BusinessError('El vehículo no está activo');
    }

    if (data.conductor_id) {
      const conductor = await Conductor.findByPk(data.conductor_id, {
        include: [{ association: 'tercero' }],
      });
      if (!conductor) throw new NotFoundError('Conductor');
      if (!conductor.activo) throw new BusinessError('El conductor no está activo');
    }

    const consecutivo = await generarConsecutivo(data.agencia_id, 'remesas');

    const remesa = await Remesa.create({
      ...data,
      consecutivo,
      estado: 'borrador',
      creado_por: userId,
    });

    if (data.remisiones && data.remisiones.length > 0) {
      const remisiones = data.remisiones.map((r) => ({
        ...r,
        remesa_id: remesa.id,
      }));
      await RemesaRemision.bulkCreate(remisiones);
    }

    logger.info(`Remesa creada: ${remesa.consecutivo}`, { remesaId: remesa.id, userId });
    return this.findById(remesa.id);
  }

  async update(id, data, userId) {
    const { Remesa } = require('../../infrastructure/database/models');
    const remesa = await Remesa.findByPk(id);
    if (!remesa) throw new NotFoundError('Remesa');

    if (['entregado', 'liquidado', 'anulado'].includes(remesa.estado)) {
      throw new BusinessError(`No se puede modificar una remesa en estado ${remesa.estado}`);
    }

    await remesa.update({ ...data, updated_at: new Date() });
    logger.info(`Remesa actualizada: ${remesa.consecutivo}`, { remesaId: id, userId });
    return this.findById(id);
  }

  async cambiarEstado(id, nuevoEstado, userId) {
    const { Remesa } = require('../../infrastructure/database/models');
    const remesa = await Remesa.findByPk(id);
    if (!remesa) throw new NotFoundError('Remesa');

    const transiciones = {
      borrador: ['programado', 'anulado'],
      programado: ['asignado', 'anulado'],
      asignado: ['cargando', 'anulado'],
      cargando: ['en_transito', 'anulado'],
      en_transito: ['entregado', 'anulado'],
      entregado: ['liquidado'],
    };

    const permitidos = transiciones[remesa.estado] || [];
    if (!permitidos.includes(nuevoEstado)) {
      throw new BusinessError(
        `Transición inválida: ${remesa.estado} → ${nuevoEstado}. Permitidas: ${permitidos.join(', ')}`
      );
    }

    const updateData = { estado: nuevoEstado };
    if (nuevoEstado === 'despachado') updateData.fecha_despacho = new Date();
    if (nuevoEstado === 'entregado') updateData.fecha_entrega = new Date();

    await remesa.update(updateData);
    logger.info(`Remesa cambio estado: ${remesa.consecutivo} → ${nuevoEstado}`, { remesaId: id, userId });
    return this.findById(id);
  }

  async anular(id, motivo, userId) {
    const { Remesa } = require('../../infrastructure/database/models');
    const remesa = await Remesa.findByPk(id);
    if (!remesa) throw new NotFoundError('Remesa');

    if (['entregado', 'liquidado'].includes(remesa.estado)) {
      throw new BusinessError('No se puede anular una remesa finalizada');
    }

    await remesa.update({
      estado: 'anulado',
      observaciones: motivo ? `${remesa.observaciones || ''}\nAnulación: ${motivo}` : remesa.observaciones,
    });
    logger.info(`Remesa anulada: ${remesa.consecutivo}`, { remesaId: id, userId, motivo });
    return this.findById(id);
  }

  async findByFilters(filters = {}) {
    const { Remesa } = require('../../infrastructure/database/models');
    const where = { deletedAt: null };

    if (filters.agencia_id) where.agencia_id = filters.agencia_id;
    if (filters.estado) where.estado = filters.estado;
    if (filters.cliente_id) where.cliente_id = filters.cliente_id;
    if (filters.vehiculo_id) where.vehiculo_id = filters.vehiculo_id;
    if (filters.conductor_id) where.conductor_id = filters.conductor_id;
    if (filters.ciudad_origen_id) where.ciudad_origen_id = filters.ciudad_origen_id;
    if (filters.ciudad_destino_id) where.ciudad_destino_id = filters.ciudad_destino_id;
    if (filters.fecha_desde || filters.fecha_hasta) {
      where.created_at = {};
      if (filters.fecha_desde) where.created_at[Op.gte] = new Date(filters.fecha_desde);
      if (filters.fecha_hasta) where.created_at[Op.lte] = new Date(filters.fecha_hasta);
    }
    if (filters.search) {
      where[Op.or] = [
        { consecutivo: { [Op.like]: `%${filters.search}%` } },
        { remitente_nombre: { [Op.like]: `%${filters.search}%` } },
        { destinatario_nombre: { [Op.like]: `%${filters.search}%` } },
      ];
    }

    const page = parseInt(filters.page, 10) || 1;
    const limit = parseInt(filters.limit, 10) || 10;
    const offset = (page - 1) * limit;

    const { rows, count } = await Remesa.findAndCountAll({
      where,
      include: [
        { association: 'cliente', include: ['tercero'] },
        { association: 'ciudad_origen' },
        { association: 'ciudad_destino' },
        { association: 'vehiculo' },
        { association: 'conductor', include: ['tercero'] },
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
    const { Remesa } = require('../../infrastructure/database/models');

    const [activos, hoy, pendientes, anulados] = await Promise.all([
      Remesa.count({ where: { agencia_id: agenciaId, estado: { [Op.in]: ['programado', 'asignado', 'cargando', 'en_transito'] }, deletedAt: null } }),
      Remesa.count({ where: { agencia_id: agenciaId, estado: 'entregado', deletedAt: null, fecha_entrega: { [Op.gte]: new Date(new Date().setHours(0, 0, 0, 0)) } } }),
      Remesa.count({ where: { agencia_id: agenciaId, estado: { [Op.in]: ['borrador', 'programado'] }, deletedAt: null } }),
      Remesa.count({ where: { agencia_id: agenciaId, estado: 'anulado', deletedAt: null, updated_at: { [Op.gte]: new Date(new Date().setHours(0, 0, 0, 0)) } } }),
    ]);

    return { viajesActivos: activos, entregasHoy: hoy, pendientes, anulacionesHoy: anulados };
  }
}

module.exports = new RemesaService();
