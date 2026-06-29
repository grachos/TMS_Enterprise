const manifiestoService = require('../../application/services/manifiesto.service');

class ManifiestoController {
  async list(req, res, next) {
    try {
      const filters = { ...req.query, agencia_id: req.user.agencia_id };
      const result = await manifiestoService.findByFilters(filters);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const manifiesto = await manifiestoService.findById(req.params.id, {
        include: [
          { association: 'remesas', include: ['cliente', 'ciudad_origen', 'ciudad_destino'] },
          'vehiculo',
          { association: 'conductor', include: ['tercero'] },
          'control_trafico',
          'contabilidad_manifiesto',
        ],
      });
      res.json({ data: manifiesto });
    } catch (error) {
      next(error);
    }
  }

  async consolidar(req, res, next) {
    try {
      const result = await manifiestoService.consolidar({ ...req.body, agencia_id: req.user.agencia_id }, req.user.id);
      res.status(201).json({ data: result, message: 'Manifiesto consolidado exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async despachar(req, res, next) {
    try {
      const result = await manifiestoService.despachar(req.params.id, req.user.id);
      res.json({ data: result, message: 'Manifiesto despachado exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async completar(req, res, next) {
    try {
      const result = await manifiestoService.completar(req.params.id, req.user.id);
      res.json({ data: result, message: 'Manifiesto completado exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async anular(req, res, next) {
    try {
      await manifiestoService.update(req.params.id, { estado: 'anulado' });
      res.json({ message: 'Manifiesto anulado exitosamente' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ManifiestoController();
