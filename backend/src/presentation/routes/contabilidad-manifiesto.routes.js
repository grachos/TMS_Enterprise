const express = require('express');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', (req, res) => {
  res.json({ module: 'contabilidad-manifiestos', message: 'contabilidad-manifiestos API' });
});

module.exports = router;