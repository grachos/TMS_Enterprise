const express = require('express');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', (req, res) => {
  res.json({ module: 'integraciones-mintransporte', message: 'integraciones-mintransporte API' });
});

module.exports = router;