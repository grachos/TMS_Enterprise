const { Op } = require('sequelize');
const { NotFoundError, BusinessError } = require('../../shared/errors/AppError');
const { logger } = require('../../shared/logger');
const BaseService = require('./base.service');

class VehiculoService extends BaseService {
  constructor() {
    super('Vehiculo');
  }

  toNull(v) {
    return (v === '' || v === undefined || v === null) ? null : v;
  }

  toInt(v) {
    const n = this.toNull(v);
    return n !== null ? parseInt(n, 10) : null;
  }

  toFloat(v) {
    const n = this.toNull(v);
    return n !== null ? parseFloat(n) : null;
  }

  async create(data, userId) {
    const { Vehiculo, sequelize } = require('../../infrastructure/database/models');

    try {
      const vehiculo = await Vehiculo.create({
        agencia_id: data.agencia_id,
        propietario_id: this.toNull(data.propietario_id),
        tipo_vehiculo_id: this.toNull(data.tipo_vehiculo_id),
        placa: data.placa,
        numero_interno: this.toNull(data.numero_interno),
        marca: this.toNull(data.marca),
        linea: this.toNull(data.linea),
        modelo: this.toInt(data.modelo),
        color: this.toNull(data.color),
        capacidad_carga_kg: this.toFloat(data.capacidad_carga_kg),
        capacidad_volumen_m3: this.toFloat(data.capacidad_volumen_m3),
        numero_ejes: this.toInt(data.numero_ejes),
        numero_pasajeros: this.toInt(data.numero_pasajeros),
        soat_vigencia: this.toNull(data.soat_vigencia),
        rtm_vigencia: this.toNull(data.rtm_vigencia),
        seguro_contractual: this.toNull(data.seguro_contractual),
        seguro_contractual_vigencia: this.toNull(data.seguro_contractual_vigencia),
        seguro_extracontractual: this.toNull(data.seguro_extracontractual),
        seguro_extracontractual_vigencia: this.toNull(data.seguro_extracontractual_vigencia),
        observaciones: this.toNull(data.observaciones),
        activo: true,
      });

      logger.info(`Vehículo creado: ${data.placa}`, { vehiculoId: vehiculo.id, userId });
      return this.findById(vehiculo.id, { include: [{ association: 'tipoVehiculo' }] });
    } catch (err) {
      if (err.name === 'SequelizeUniqueConstraintError' && err.fields?.placa) {
        throw new BusinessError(`Ya existe un vehículo con la placa "${data.placa}"`);
      }
      throw err;
    }
  }

  async update(id, data, userId) {
    const vehiculo = await this.findById(id);
    if (!vehiculo) throw new NotFoundError('Vehículo');

    try {
      await vehiculo.update({
        tipo_vehiculo_id: 'tipo_vehiculo_id' in data ? this.toNull(data.tipo_vehiculo_id) : vehiculo.tipo_vehiculo_id,
        placa: data.placa || vehiculo.placa,
        numero_interno: 'numero_interno' in data ? this.toNull(data.numero_interno) : vehiculo.numero_interno,
        marca: 'marca' in data ? this.toNull(data.marca) : vehiculo.marca,
        linea: 'linea' in data ? this.toNull(data.linea) : vehiculo.linea,
        modelo: 'modelo' in data ? this.toInt(data.modelo) : vehiculo.modelo,
        color: 'color' in data ? this.toNull(data.color) : vehiculo.color,
        capacidad_carga_kg: 'capacidad_carga_kg' in data ? this.toFloat(data.capacidad_carga_kg) : vehiculo.capacidad_carga_kg,
        capacidad_volumen_m3: 'capacidad_volumen_m3' in data ? this.toFloat(data.capacidad_volumen_m3) : vehiculo.capacidad_volumen_m3,
        numero_ejes: 'numero_ejes' in data ? this.toInt(data.numero_ejes) : vehiculo.numero_ejes,
        numero_pasajeros: 'numero_pasajeros' in data ? this.toInt(data.numero_pasajeros) : vehiculo.numero_pasajeros,
        soat_vigencia: 'soat_vigencia' in data ? this.toNull(data.soat_vigencia) : vehiculo.soat_vigencia,
        rtm_vigencia: 'rtm_vigencia' in data ? this.toNull(data.rtm_vigencia) : vehiculo.rtm_vigencia,
        seguro_contractual: 'seguro_contractual' in data ? this.toNull(data.seguro_contractual) : vehiculo.seguro_contractual,
        seguro_contractual_vigencia: 'seguro_contractual_vigencia' in data ? this.toNull(data.seguro_contractual_vigencia) : vehiculo.seguro_contractual_vigencia,
        seguro_extracontractual: 'seguro_extracontractual' in data ? this.toNull(data.seguro_extracontractual) : vehiculo.seguro_extracontractual,
        seguro_extracontractual_vigencia: 'seguro_extracontractual_vigencia' in data ? this.toNull(data.seguro_extracontractual_vigencia) : vehiculo.seguro_extracontractual_vigencia,
        observaciones: 'observaciones' in data ? this.toNull(data.observaciones) : vehiculo.observaciones,
        activo: data.activo !== undefined ? data.activo : vehiculo.activo,
      });

      logger.info(`Vehículo actualizado: ${id}`, { vehiculoId: id, userId });
      return this.findById(id, { include: [{ association: 'tipoVehiculo' }] });
    } catch (err) {
      if (err.name === 'SequelizeUniqueConstraintError' && err.fields?.placa) {
        throw new BusinessError(`Ya existe otro vehículo con la placa "${data.placa}"`);
      }
      throw err;
    }
  }

  async delete(id) {
    const { Remesa, Manifiesto } = require('../../infrastructure/database/models');
    const vehiculo = await this.findById(id);
    if (!vehiculo) throw new NotFoundError('Vehículo');

    const remesasActivas = await Remesa.count({
      where: {
        vehiculo_id: id,
        deletedAt: null,
        estado: { [Op.notIn]: ['liquidado', 'anulado'] },
      },
    });

    if (remesasActivas > 0) {
      throw new BusinessError(`No se puede eliminar el vehículo porque tiene ${remesasActivas} remesa(s) activa(s) asociada(s)`);
    }

    const manifiestosActivos = await Manifiesto.count({
      where: {
        vehiculo_id: id,
        deletedAt: null,
        estado: { [Op.notIn]: ['facturado', 'pagado', 'anulado'] },
      },
    });

    if (manifiestosActivos > 0) {
      throw new BusinessError(`No se puede eliminar el vehículo porque tiene ${manifiestosActivos} manifiesto(s) activo(s) asociado(s)`);
    }

    await vehiculo.destroy();
    logger.info(`Vehículo eliminado: ${id}`);
    return { message: 'Vehículo eliminado exitosamente' };
  }

  async findByFilters(filters = {}) {
    const { Vehiculo } = require('../../infrastructure/database/models');
    const where = { deletedAt: null };

    if (filters.activo !== undefined && filters.activo !== '') {
      where.activo = filters.activo === 'true' || filters.activo === true;
    }

    if (filters.search) {
      where[Op.or] = [
        { placa: { [Op.like]: `%${filters.search}%` } },
        { marca: { [Op.like]: `%${filters.search}%` } },
        { numero_interno: { [Op.like]: `%${filters.search}%` } },
      ];
    }

    const page = parseInt(filters.page, 10) || 1;
    const limit = parseInt(filters.limit, 10) || 10;
    const offset = (page - 1) * limit;

    const { rows, count } = await Vehiculo.findAndCountAll({
      where,
      include: [
        { association: 'tipoVehiculo' },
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

  async toggleActivo(id, activo, userId) {
    const vehiculo = await this.findById(id);
    if (!vehiculo) throw new NotFoundError('Vehículo');

    await vehiculo.update({ activo });
    logger.info(`Vehículo estado cambiado: ${id} → activo=${activo}`, { vehiculoId: id, userId });
    return this.findById(id, { include: [{ association: 'tipoVehiculo' }] });
  }
}

module.exports = new VehiculoService();
