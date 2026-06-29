const authService = require('../../application/services/auth.service');
const { logger } = require('../../shared/logger');

class AuthController {
  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      logger.info(`User login: ${email}`);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async refresh(req, res, next) {
    try {
      const { refreshToken } = req.body;
      const result = await authService.refresh(refreshToken);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async logout(req, res, next) {
    try {
      await authService.logout(req.user.id, req.body.refreshToken);
      logger.info(`User logout: ${req.user.id}`);
      res.json({ message: 'Logged out successfully' });
    } catch (error) {
      next(error);
    }
  }

  async setup2FA(req, res, next) {
    try {
      const result = await authService.setup2FA(req.user.id);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async verify2FA(req, res, next) {
    try {
      const { token } = req.body;
      const result = await authService.verify2FA(req.user.id, token);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async resetPassword(req, res, next) {
    try {
      const { email, token, password } = req.body;
      await authService.resetPassword(email, token, password);
      res.json({ message: 'Password reset successfully' });
    } catch (error) {
      next(error);
    }
  }

  async changePassword(req, res, next) {
    try {
      const { currentPassword, newPassword } = req.body;
      await authService.changePassword(req.user.id, currentPassword, newPassword);
      res.json({ message: 'Password changed successfully' });
    } catch (error) {
      next(error);
    }
  }

  async getCurrentUser(req, res, next) {
    try {
      const user = await authService.getCurrentUser(req.user.id);
      res.json({ data: user });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();
