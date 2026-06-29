const express = require('express');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/', (req, res) => {
  res.json({ module: 'liquidaciones', message: 'liquidaciones API' });
});

module.exports = router;