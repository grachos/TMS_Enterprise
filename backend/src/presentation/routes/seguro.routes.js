const express = require('express');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', (req, res) => {
  res.json({ module: 'integraciones-seguros', message: 'integraciones-seguros API' });
});

module.exports = router;