const express = require('express');
const router = express.Router();
const vehiculoController = require('../controllers/vehiculo.controller');
const { validate } = require('../middlewares/validateMiddleware');
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const { vehiculoCreateSchema, vehiculoUpdateSchema } = require('../validators/vehiculo.validator');

router.use(authenticate);

router.get('/',
  authorize('super_admin', 'admin', 'operaciones', 'gerencia'),
  vehiculoController.list
);

router.get('/:id',
  authorize('super_admin', 'admin', 'operaciones', 'gerencia'),
  vehiculoController.getById
);

router.post('/',
  authorize('super_admin', 'admin', 'operaciones'),
  validate(vehiculoCreateSchema),
  vehiculoController.create
);

router.put('/:id',
  authorize('super_admin', 'admin', 'operaciones', 'gerencia'),
  validate(vehiculoUpdateSchema),
  vehiculoController.update
);

router.patch('/:id/toggle-activo',
  authorize('super_admin', 'admin', 'operaciones', 'despachador'),
  vehiculoController.toggleActivo
);

router.delete('/:id',
  authorize('super_admin', 'admin'),
  vehiculoController.delete
);

module.exports = router;
