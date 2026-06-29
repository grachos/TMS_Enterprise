const vehiculoService = require('../../application/services/vehiculo.service');
const { logger } = require('../../shared/logger');

class VehiculoController {
  async list(req, res, next) {
    try {
      const filters = { ...req.query };
      if (!filters.agencia_id && (req.user.agenciaId || req.user.agencia_id)) {
        filters.agencia_id = req.user.agenciaId || req.user.agencia_id;
      }
      const result = await vehiculoService.findByFilters(filters);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const vehiculo = await vehiculoService.findById(req.params.id, {
        include: [{ association: 'tipoVehiculo' }],
      });
      res.json({ data: vehiculo });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = { ...req.body, agencia_id: req.body.agencia_id || req.user.agenciaId || req.user.agencia_id };
      const vehiculo = await vehiculoService.create(data, req.user.id);
      res.status(201).json({ data: vehiculo, message: 'Vehículo creado exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const vehiculo = await vehiculoService.update(req.params.id, req.body, req.user.id);
      res.json({ data: vehiculo, message: 'Vehículo actualizado exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async toggleActivo(req, res, next) {
    try {
      const { activo } = req.body;
      const vehiculo = await vehiculoService.toggleActivo(req.params.id, activo, req.user.id);
      const msg = activo ? 'Vehículo habilitado' : 'Vehículo deshabilitado';
      res.json({ data: vehiculo, message: msg });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await vehiculoService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new VehiculoController();
