const { Op } = require('sequelize');
const { NotFoundError, BusinessError } = require('../../shared/errors/AppError');
const { logger } = require('../../shared/logger');
const BaseService = require('./base.service');

class ManifiestoService extends BaseService {
  constructor() {
    super('Manifiesto');
  }

  async consolidar(data, userId) {
    const { Manifiesto, ManifiestoRemesa, Remesa, Vehiculo, Conductor } = require('../../infrastructure/database/models');
    const { generarConsecutivo } = require('../../shared/utils/consecutivo');

    const vehiculo = await Vehiculo.findByPk(data.vehiculo_id);
    if (!vehiculo) throw new NotFoundError('Vehículo');
    if (!vehiculo.activo) throw new BusinessError('El vehículo no está activo');

    const conductor = await Conductor.findByPk(data.conductor_id, {
      include: [{ association: 'tercero' }],
    });
    if (!conductor) throw new NotFoundError('Conductor');
    if (!conductor.activo) throw new BusinessError('El conductor no está activo');

    if (!data.remesa_ids || data.remesa_ids.length === 0) {
      throw new BusinessError('Debe seleccionar al menos una remesa para consolidar');
    }

    const remesas = await Remesa.findAll({
      where: {
        id: { [Op.in]: data.remesa_ids },
        estado: { [Op.in]: ['programado', 'asignado'] },
        deletedAt: null,
      },
      include: [{ association: 'cliente' }],
    });

    if (remesas.length !== data.remesa_ids.length) {
      throw new BusinessError('Algunas remesas no están disponibles para consolidación');
    }

    const totalPeso = remesas.reduce((sum, r) => sum + parseFloat(r.peso_bruto_kg || 0), 0);
    const totalVolumen = remesas.reduce((sum, r) => sum + parseFloat(r.volumen_m3 || 0), 0);
    const totalValor = remesas.reduce((sum, r) => sum + parseFloat(r.valor_declarado || 0), 0);

    if (vehiculo.capacidad_carga_kg && totalPeso > parseFloat(vehiculo.capacidad_carga_kg)) {
      throw new BusinessError(`El peso total (${totalPeso}kg) excede la capacidad del vehículo (${vehiculo.capacidad_carga_kg}kg)`);
    }

    const consecutivo = await generarConsecutivo(data.agencia_id, 'manifiestos');

    const manifiesto = await Manifiesto.create({
      agencia_id: data.agencia_id,
      consecutivo,
      ciudad_origen_id: data.ciudad_origen_id,
      ciudad_destino_id: data.ciudad_destino_id,
      tipo_despacho_id: data.tipo_despacho_id,
      vehiculo_id: data.vehiculo_id,
      conductor_id: data.conductor_id,
      semirremolque_id: data.semirremolque_id,
      ruta_descripcion: data.ruta_descripcion,
      total_remesas: remesas.length,
      total_peso_kg: totalPeso,
      total_volumen_m3: totalVolumen,
      total_valor_declarado: totalValor,
      fecha_salida: data.fecha_salida,
      kilometros_planificados: data.kilometros_planificados,
      estado: 'consolidado',
      creado_por: userId,
    });

    const relaciones = remesas.map((r, i) => ({
      manifiesto_id: manifiesto.id,
      remesa_id: r.id,
      orden: i + 1,
    }));
    await ManifiestoRemesa.bulkCreate(relaciones);

    await Promise.all(
      remesas.map((r) => r.update({ estado: 'asignado' }))
    );

    logger.info(`Manifiesto consolidado: ${manifiesto.consecutivo}`, {
      remesasCount: remesas.length,
      userId,
    });

    return this.findById(manifiesto.id, {
      include: [
        { association: 'remesas', include: ['cliente'] },
        { association: 'vehiculo' },
        { association: 'conductor', include: ['tercero'] },
      ],
    });
  }

  async despachar(id, userId) {
    const { Manifiesto, MinTransporteLog } = require('../../infrastructure/database/models');
    const manifest = await Manifiesto.findByPk(id);

    if (!manifest) throw new NotFoundError('Manifiesto');
    if (manifest.estado !== 'consolidado') {
      throw new BusinessError('El manifiesto debe estar en estado consolidado para despachar');
    }

    await manifest.update({
      estado: 'despachado',
      fecha_salida: new Date(),
    });

    try {
      const xmlGenerado = await this._generarXMLMinTransporte(manifest);
      await MinTransporteLog.create({
        manifiesto_id: id,
        tipo: 'envio',
        xml_enviado: xmlGenerado,
        estado: 'pendiente',
      });
      await manifest.update({ xml_mintransporte_enviado: true });
    } catch (error) {
      logger.error('Error generando XML MinTransporte:', error);
    }

    logger.info(`Manifiesto despachado: ${manifest.consecutivo}`, { userId });
    return this.findById(id);
  }

  async completar(id, userId) {
    const { Manifiesto, ContabilidadManifiesto } = require('../../infrastructure/database/models');
    const manifest = await Manifiesto.findByPk(id);

    if (!manifest) throw new NotFoundError('Manifiesto');
    if (manifest.estado !== 'en_ruta') {
      throw new BusinessError('El manifiesto debe estar en ruta para completarse');
    }

    await manifest.update({
      estado: 'completado',
      fecha_llegada: new Date(),
    });

    const utilidadBruta = parseFloat(manifest.total_ingresos || 0) - parseFloat(manifest.total_costos || 0);
    const margen = manifest.total_ingresos > 0
      ? (utilidadBruta / parseFloat(manifest.total_ingresos)) * 100
      : 0;

    await ContabilidadManifiesto.create({
      manifiesto_id: id,
      total_ingresos: manifest.total_ingresos,
      total_costos_transporte: manifest.total_costos,
      total_anticipos: manifest.total_anticipos,
      utilidad_bruta: utilidadBruta,
      margen_porcentaje: margen,
    });

    logger.info(`Manifiesto completado: ${manifest.consecutivo}`, { userId, margen });
    return this.findById(id);
  }

  async _generarXMLMinTransporte(manifest) {
    const xmlbuilder = require('xmlbuilder');
    const xml = xmlbuilder.create('manifiestoCarga', { version: '1.0', encoding: 'UTF-8' })
      .ele('numero', manifest.consecutivo)
      .up()
      .ele('fecha', new Date().toISOString().split('T')[0])
      .up()
      .ele('origen', manifest.ciudadOrigen?.nombre || '')
      .up()
      .ele('destino', manifest.ciudadDestino?.nombre || '')
      .up()
      .ele('remesas', manifest.total_remesas)
      .up()
      .ele('pesoTotal', manifest.total_peso_kg)
      .up()
      .ele('volumenTotal', manifest.total_volumen_m3)
      .up()
      .ele('vehiculo', manifest.vehiculo?.placa || '')
      .up()
      .ele('conductor', manifest.conductor?.tercero?.nombre_completo || '')
      .up()
      .end({ pretty: true });

    return xml;
  }

  async findByFilters(filters = {}) {
    const { Manifiesto } = require('../../infrastructure/database/models');
    const where = { deletedAt: null };

    if (filters.agencia_id) where.agencia_id = filters.agencia_id;
    if (filters.estado) where.estado = filters.estado;
    if (filters.vehiculo_id) where.vehiculo_id = filters.vehiculo_id;

    const page = parseInt(filters.page, 10) || 1;
    const limit = parseInt(filters.limit, 10) || 10;
    const offset = (page - 1) * limit;

    const { rows, count } = await Manifiesto.findAndCountAll({
      where,
      include: [
        { association: 'remesas', include: ['cliente'] },
        { association: 'vehiculo' },
        { association: 'conductor', include: ['tercero'] },
      ],
      order: [['created_at', 'DESC']],
      limit,
      offset,
    });

    return {
      data: rows,
      meta: { total: count, page, limit, pages: Math.ceil(count / limit) },
    };
  }
}

module.exports = new ManifiestoService();
