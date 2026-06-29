const express = require('express');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', (req, res) => {
  res.json({ module: 'ordenes-cargue', message: 'ordenes-cargue API' });
});

module.exports = router;