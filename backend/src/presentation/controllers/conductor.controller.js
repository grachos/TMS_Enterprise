const conductorService = require('../../application/services/conductor.service');
const { logger } = require('../../shared/logger');

class ConductorController {
  async list(req, res, next) {
    try {
      const agenciaId = req.user.agenciaId || req.user.agencia_id;
      const filters = { ...req.query };
      if (agenciaId) filters.agencia_id = agenciaId;
      const result = await conductorService.findByFilters(filters);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const conductor = await conductorService.findById(req.params.id, {
        include: [{ association: 'tercero' }],
      });
      res.json({ data: conductor });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = { ...req.body, agencia_id: req.user.agenciaId || req.user.agencia_id };
      const conductor = await conductorService.create(data, req.user.id);
      res.status(201).json({ data: conductor, message: 'Conductor creado exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const conductor = await conductorService.update(req.params.id, req.body, req.user.id);
      res.json({ data: conductor, message: 'Conductor actualizado exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async trabajar(req, res, next) {
    try {
      const { activo } = req.body;
      const conductor = await conductorService.trabajar(req.params.id, activo, req.user.id);
      const msg = activo ? 'Conductor habilitado para trabajar' : 'Conductor deshabilitado';
      res.json({ data: conductor, message: msg });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await conductorService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ConductorController();
