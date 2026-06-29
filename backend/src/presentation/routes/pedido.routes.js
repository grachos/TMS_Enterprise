const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedido.controller');
const { validate } = require('../middlewares/validateMiddleware');
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const { pedidoCreateSchema, pedidoUpdateSchema, pedidoEstadoSchema } = require('../validators/pedido.validator');

// ─── Mapa: estado solicitado → permiso requerido ───
const TRANSICION_PERMISO = {
  pendiente_aprobacion: 'pedidos:enviar',
  aprobado:             'pedidos:aprobar',
  en_ejecucion:         'pedidos:ejecutar',
  completado:           'pedidos:completar',
  cerrado:              'pedidos:cerrar',
  anulado:              'pedidos:anular',
};

function requireEstadoPermiso(req, res, next) {
  const permiso = TRANSICION_PERMISO[req.body.estado];
  if (!permiso) return next();
  if (req.user.role === 'super_admin') return next();
  if (!req.user.permissions || !req.user.permissions.includes(permiso)) {
    const ForbiddenError = require('../../shared/errors/AppError').ForbiddenError;
    return next(new ForbiddenError(`Permiso requerido: ${permiso}`));
  }
  next();
}

router.use(authenticate);

router.get('/estadisticas',
  authorize('super_admin', 'admin', 'gerencia', 'comercial'),
  pedidoController.getEstadisticas
);

router.get('/',
  authorize('super_admin', 'admin', 'despachador', 'operaciones', 'comercial', 'gerencia'),
  pedidoController.list
);

router.get('/:id',
  authorize('super_admin', 'admin', 'despachador', 'operaciones', 'comercial', 'gerencia'),
  pedidoController.getById
);

router.post('/',
  authorize('super_admin', 'admin', 'comercial', 'operaciones'),
  validate(pedidoCreateSchema),
  pedidoController.create
);

router.put('/:id',
  authorize('super_admin', 'admin', 'comercial', 'operaciones'),
  validate(pedidoUpdateSchema),
  pedidoController.update
);

router.patch('/:id/estado',
  authorize('super_admin', 'admin', 'comercial', 'gerencia', 'operaciones', 'despachador'),
  validate(pedidoEstadoSchema),
  requireEstadoPermiso,
  pedidoController.cambiarEstado
);

router.patch('/:id/anular',
  authorize('super_admin', 'admin', 'comercial', 'operaciones', 'despachador'),
  requireEstadoPermiso,
  pedidoController.anular
);

router.delete('/:id',
  authorize('super_admin', 'admin'),
  pedidoController.delete
);

module.exports = router;
