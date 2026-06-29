const express = require('express');
const router = express.Router();
const manifiestoController = require('../controllers/manifiesto.controller');
const { authorize } = require('../middlewares/authMiddleware');

router.get('/',
  authorize('super_admin', 'admin', 'despachador', 'operaciones', 'gerencia'),
  manifiestoController.list
);

router.get('/:id',
  authorize('super_admin', 'admin', 'despachador', 'operaciones', 'gerencia'),
  manifiestoController.getById
);

router.post('/consolidar',
  authorize('super_admin', 'admin', 'despachador'),
  manifiestoController.consolidar
);

router.patch('/:id/despachar',
  authorize('super_admin', 'admin', 'despachador'),
  manifiestoController.despachar
);

router.patch('/:id/completar',
  authorize('super_admin', 'admin', 'operaciones'),
  manifiestoController.completar
);

router.patch('/:id/anular',
  authorize('super_admin', 'admin'),
  manifiestoController.anular
);

module.exports = router;
