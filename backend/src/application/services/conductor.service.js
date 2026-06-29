const { Op } = require('sequelize');
const { NotFoundError, BusinessError } = require('../../shared/errors/AppError');
const { logger } = require('../../shared/logger');
const BaseService = require('./base.service');

class ConductorService extends BaseService {
  constructor() {
    super('Conductor');
  }

  async create(data, userId) {
    const { sequelize } = require('../../config/database');
    const { Conductor, Tercero } = require('../../infrastructure/database/models');

    const nombreCompleto = `${data.nombres} ${data.apellidos}`;
    const toNull = (v) => (v === '' || v === undefined ? null : v);

    const result = await sequelize.transaction(async (tx) => {
      const tercero = await Tercero.create({
        agencia_id: data.agencia_id,
        tipo_persona: 'natural',
        tipo_documento_id: toNull(data.tipo_documento_id),
        numero_documento: data.numero_documento,
        nombre_completo: nombreCompleto,
        direccion: toNull(data.direccion),
        ciudad_id: toNull(data.ciudad_id),
        telefono: toNull(data.telefono),
        celular: toNull(data.celular),
        email: toNull(data.email),
      }, { transaction: tx });

      const conductor = await Conductor.create({
        tercero_id: tercero.id,
        licencia_conduccion: toNull(data.licencia_conduccion),
        categoria_licencia: toNull(data.categoria_licencia),
        fecha_vencimiento_licencia: toNull(data.fecha_vencimiento_licencia),
        fecha_examen_medico: toNull(data.fecha_examen_medico),
        fecha_vencimiento_curso: toNull(data.fecha_vencimiento_curso),
        numero_interno: toNull(data.numero_interno),
        observaciones: toNull(data.observaciones),
        activo: true,
      }, { transaction: tx });

      return conductor.id;
    });

    logger.info(`Conductor creado: ${nombreCompleto}`, { conductorId: result, userId });
    return this.findById(result, { include: [{ association: 'tercero' }] });
  }

  async update(id, data, userId) {
    const { sequelize } = require('../../config/database');
    const conductor = await this.findById(id, { include: ['tercero'] });
    if (!conductor) throw new NotFoundError('Conductor');

    const toNull = (v) => (v === '' || v === undefined ? null : v);

    try {
      const nombres = data.nombres || conductor.tercero.nombre_completo;
      await sequelize.query('CALL sp_actualizar_conductor(:conductor_id, :nombres, :apellidos, :telefono, :celular, :email, :direccion, :licencia_conduccion, :categoria_licencia, :fecha_vencimiento_licencia, :fecha_examen_medico, :fecha_vencimiento_curso, :numero_interno, :observaciones, :activo, :usuario_id)', {
        replacements: {
          conductor_id: id,
          nombres: data.nombres || null,
          apellidos: data.apellidos || null,
          telefono: toNull(data.telefono),
          celular: toNull(data.celular),
          email: toNull(data.email),
          direccion: toNull(data.direccion),
          licencia_conduccion: toNull(data.licencia_conduccion),
          categoria_licencia: toNull(data.categoria_licencia),
          fecha_vencimiento_licencia: toNull(data.fecha_vencimiento_licencia),
          fecha_examen_medico: toNull(data.fecha_examen_medico),
          fecha_vencimiento_curso: toNull(data.fecha_vencimiento_curso),
          numero_interno: toNull(data.numero_interno),
          observaciones: toNull(data.observaciones),
          activo: data.activo !== undefined ? data.activo : null,
          usuario_id: userId,
        },
      });
      logger.info(`Conductor actualizado via SP: ${id}`, { conductorId: id, userId });
      return this.findById(id, { include: [{ association: 'tercero' }] });
    } catch (err) {
      const msg = err.original?.sqlMessage || err.message || 'Error al actualizar conductor';
      if (msg.includes('Conductor no encontrado') || msg.includes('no encontrado')) {
        throw new NotFoundError('Conductor');
      }
      throw new BusinessError(msg);
    }
  }

  async delete(id) {
    const { Remesa, Manifiesto } = require('../../infrastructure/database/models');
    const conductor = await this.findById(id);
    if (!conductor) throw new NotFoundError('Conductor');

    const remesasActivas = await Remesa.count({
      where: {
        conductor_id: id,
        deletedAt: null,
        estado: { [Op.notIn]: ['liquidado', 'anulado'] },
      },
    });

    if (remesasActivas > 0) {
      throw new BusinessError(`No se puede eliminar el conductor porque tiene ${remesasActivas} remesa(s) activa(s) asociada(s)`);
    }

    const manifiestosActivos = await Manifiesto.count({
      where: {
        conductor_id: id,
        deletedAt: null,
        estado: { [Op.notIn]: ['facturado', 'pagado', 'anulado'] },
      },
    });

    if (manifiestosActivos > 0) {
      throw new BusinessError(`No se puede eliminar el conductor porque tiene ${manifiestosActivos} manifiesto(s) activo(s) asociado(s)`);
    }

    await conductor.destroy();
    logger.info(`Conductor eliminado: ${id}`);
    return { message: 'Conductor eliminado exitosamente' };
  }

  async findByFilters(filters = {}) {
    const { Conductor } = require('../../infrastructure/database/models');
    const where = { deletedAt: null };

    if (filters.activo !== undefined && filters.activo !== '') {
      where.activo = filters.activo === 'true' || filters.activo === true;
    }

    if (filters.search) {
      where[Op.or] = [
        { '$tercero.nombre_completo$': { [Op.like]: `%${filters.search}%` } },
        { '$tercero.numero_documento$': { [Op.like]: `%${filters.search}%` } },
        { '$tercero.telefono$': { [Op.like]: `%${filters.search}%` } },
        { '$tercero.celular$': { [Op.like]: `%${filters.search}%` } },
        { licencia_conduccion: { [Op.like]: `%${filters.search}%` } },
      ];
    }

    const page = parseInt(filters.page, 10) || 1;
    const limit = parseInt(filters.limit, 10) || 10;
    const offset = (page - 1) * limit;

    const { rows, count } = await Conductor.findAndCountAll({
      where,
      include: [
        { association: 'tercero' },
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

  async trabajar(id, activo, userId) {
    const conductor = await this.findById(id, { include: ['tercero'] });
    if (!conductor) throw new NotFoundError('Conductor');

    await conductor.update({ activo });
    logger.info(`Conductor estado cambiado: ${id} → activo=${activo}`, { conductorId: id, userId });
    return this.findById(id, { include: [{ association: 'tercero' }] });
  }
}

module.exports = new ConductorService();
