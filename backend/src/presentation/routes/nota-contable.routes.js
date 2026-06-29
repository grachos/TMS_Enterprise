const express = require('express');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', (req, res) => {
  res.json({ module: 'notas-contables', message: 'notas-contables API' });
});

module.exports = router;