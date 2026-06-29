const express = require('express');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', (req, res) => {
  res.json({ module: 'tarifas-especiales', message: 'tarifas-especiales API' });
});

module.exports = router;