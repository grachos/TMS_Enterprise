const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { validate } = require('../middlewares/validateMiddleware');
const { loginSchema, refreshSchema, passwordResetSchema, setup2FASchema } = require('../validators/auth.validator');
const { authenticate } = require('../middlewares/authMiddleware');

router.post('/login', validate(loginSchema), authController.login);
router.post('/refresh', validate(refreshSchema), authController.refresh);
router.post('/logout', authenticate, authController.logout);
router.post('/2fa/setup', authenticate, validate(setup2FASchema), authController.setup2FA);
router.post('/2fa/verify', authenticate, authController.verify2FA);
router.post('/password/reset', validate(passwordResetSchema), authController.resetPassword);
router.post('/password/change', authenticate, authController.changePassword);
router.get('/me', authenticate, authController.getCurrentUser);

module.exports = router;
