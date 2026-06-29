const pedidoService = require('../../application/services/pedido.service');
const { logger } = require('../../shared/logger');

class PedidoController {
  async list(req, res, next) {
    try {
      const agenciaId = req.user.agenciaId || req.user.agencia_id;
      const filters = { ...req.query };
      if (agenciaId) filters.agencia_id = agenciaId;
      const result = await pedidoService.findByFilters(filters);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const { PedidoTarifa } = require('../../infrastructure/database/models');
      const pedido = await pedidoService.findById(req.params.id, {
        include: ['cliente'],
      });
      const tarifas = await PedidoTarifa.findAll({ where: { pedido_id: pedido.id } });
      pedido.dataValues.tarifas = tarifas;
      res.json({ data: pedido });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const pedido = await pedidoService.create(req.body, req.user.id);
      res.status(201).json({ data: pedido, message: 'Pedido creado exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const pedido = await pedidoService.update(req.params.id, req.body, req.user.id);
      res.json({ data: pedido, message: 'Pedido actualizado exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async cambiarEstado(req, res, next) {
    try {
      const { estado, motivo } = req.body;
      const pedido = await pedidoService.cambiarEstado(req.params.id, estado, req.user.id, motivo);
      res.json({ data: pedido, message: `Estado cambiado a: ${estado}` });
    } catch (error) {
      next(error);
    }
  }

  async anular(req, res, next) {
    try {
      const { motivo } = req.body;
      const pedido = await pedidoService.anular(req.params.id, motivo, req.user.id);
      res.json({ data: pedido, message: 'Pedido anulado exitosamente' });
    } catch (error) {
      next(error);
    }
  }

  async getEstadisticas(req, res, next) {
    try {
      const agenciaId = req.user.agenciaId || req.user.agencia_id;
      if (!agenciaId) return res.json({ data: { borradores: 0, pendientes: 0, activos: 0, completadosHoy: 0, anulados: 0 } });
      const stats = await pedidoService.getEstadisticas(agenciaId);
      res.json({ data: stats });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await pedidoService.delete(req.params.id);
      res.json({ message: 'Pedido eliminado exitosamente' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PedidoController();
