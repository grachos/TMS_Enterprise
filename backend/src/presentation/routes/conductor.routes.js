const express = require('express');
const router = express.Router();
const conductorController = require('../controllers/conductor.controller');
const { validate } = require('../middlewares/validateMiddleware');
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const { conductorCreateSchema, conductorUpdateSchema } = require('../validators/conductor.validator');

router.use(authenticate);

router.get('/',
  authorize('super_admin', 'admin', 'operaciones', 'gerencia'),
  conductorController.list
);

router.get('/:id',
  authorize('super_admin', 'admin', 'operaciones', 'gerencia'),
  conductorController.getById
);

router.post('/',
  authorize('super_admin', 'admin', 'operaciones'),
  validate(conductorCreateSchema),
  conductorController.create
);

router.put('/:id',
  authorize('super_admin', 'admin', 'operaciones', 'gerencia'),
  validate(conductorUpdateSchema),
  conductorController.update
);

router.patch('/:id/trabajar',
  authorize('super_admin', 'admin', 'operaciones', 'despachador'),
  conductorController.trabajar
);

router.delete('/:id',
  authorize('super_admin', 'admin'),
  conductorController.delete
);

module.exports = router;
