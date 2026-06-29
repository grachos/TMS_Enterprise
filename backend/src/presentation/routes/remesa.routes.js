const express = require('express');
const router = express.Router();
const remesaController = require('../controllers/remesa.controller');
const { validate } = require('../middlewares/validateMiddleware');
const { authorize } = require('../middlewares/authMiddleware');
const { remesaCreateSchema, remesaUpdateSchema, remesaEstadoSchema } = require('../validators/remesa.validator');

router.get('/',
  authorize('super_admin', 'admin', 'despachador', 'operaciones', 'comercial', 'gerencia', 'cliente', 'conductor'),
  remesaController.list
);

router.get('/estadisticas',
  authorize('super_admin', 'admin', 'gerencia'),
  remesaController.getEstadisticas
);

router.get('/:id',
  authorize('super_admin', 'admin', 'despachador', 'operaciones', 'comercial', 'gerencia', 'cliente', 'conductor'),
  remesaController.getById
);

router.post('/',
  authorize('super_admin', 'admin', 'despachador', 'operaciones'),
  validate(remesaCreateSchema),
  remesaController.create
);

router.put('/:id',
  authorize('super_admin', 'admin', 'despachador', 'operaciones'),
  validate(remesaUpdateSchema),
  remesaController.update
);

router.patch('/:id/estado',
  authorize('super_admin', 'admin', 'despachador', 'operaciones'),
  validate(remesaEstadoSchema),
  remesaController.cambiarEstado
);

router.patch('/:id/anular',
  authorize('super_admin', 'admin', 'despachador'),
  remesaController.anular
);

router.delete('/:id',
  authorize('super_admin', 'admin'),
  remesaController.delete
);

module.exports = router;
