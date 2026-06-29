const remesaService = require('../../application/services/remesa.service');
const { logger } = require('../../shared/logger');

class RemesaController {
  async list(req, res, next) {
    try {
      const filters = { ...req.query, agencia_id: req.user.agencia_id };
      const result = await remesaService.findByFilters(filters);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const remesa = await remesaService.findById(req.params.id, {
        include: [
          'cliente', 'ciudad_origen', 'ciudad_destino', 'vehiculo',
          { association: 'conductor', include: ['tercero'] },
          'remisiones', 'seguro', 'cumplido',
        ],
      });
      res.json({ data: remesa });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const remesa = await remesaService.create(req.body, req.user.id);
      res.status(201).json({ data: remesa, message: 'Remesa creada exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const remesa = await remesaService.update(req.params.id, req.body, req.user.id);
      res.json({ data: remesa, message: 'Remesa actualizada exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async cambiarEstado(req, res, next) {
    try {
      const { estado } = req.body;
      const remesa = await remesaService.cambiarEstado(req.params.id, estado, req.user.id);
      res.json({ data: remesa, message: `Estado cambiado a: ${estado}` });
    } catch (error) {
      next(error);
    }
  }

  async anular(req, res, next) {
    try {
      const { motivo } = req.body;
      const remesa = await remesaService.anular(req.params.id, motivo, req.user.id);
      res.json({ data: remesa, message: 'Remesa anulada exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async getEstadisticas(req, res, next) {
    try {
      const stats = await remesaService.getEstadisticas(req.user.agencia_id);
      res.json({ data: stats });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await remesaService.delete(req.params.id);
      res.json({ message: 'Remesa eliminada exitosamente' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new RemesaController();
