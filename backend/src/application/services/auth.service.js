const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const { UnauthorizedError, ValidationError } = require('../../shared/errors/AppError');
const { logger } = require('../../shared/logger');

class AuthService {
  constructor() {
    this.refreshTokens = new Map();
  }

  async login(email, password) {
    const { usuarioRepository } = require('../../infrastructure/database/repositories');
    const user = await usuarioRepository.findByEmail(email);

    if (!user) {
      throw new UnauthorizedError('Invalid credentials');
    }

    if (!user.activo) {
      throw new UnauthorizedError('Account is disabled');
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      await this._recordFailedAttempt(user.id);
      throw new UnauthorizedError('Invalid credentials');
    }

    const permissions = await usuarioRepository.getPermissions(user.id);

    const accessToken = this._generateAccessToken(user, permissions);
    const refreshToken = this._generateRefreshToken(user);

    this.refreshTokens.set(refreshToken, {
      userId: user.id,
      expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
    });

    await usuarioRepository.updateLastLogin(user.id);

    return {
      data: {
        accessToken,
        refreshToken,
        expiresIn: 900,
        user: {
          id: user.id,
          email: user.email,
          nombre: user.nombre,
          apellido: user.apellido,
          role: user.rol?.codigo,
          permissions,
          agenciaId: user.agencia_id || user.agenciaId,
          requires2FA: user.twoFactorEnabled,
        },
      },
    };
  }

  async refresh(refreshToken) {
    const stored = this.refreshTokens.get(refreshToken);
    if (!stored || stored.expiresAt < Date.now()) {
      this.refreshTokens.delete(refreshToken);
      throw new UnauthorizedError('Invalid or expired refresh token');
    }

    try {
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
      const { usuarioRepository } = require('../../infrastructure/database/repositories');
      const user = await usuarioRepository.findById(decoded.sub);

      if (!user || !user.activo) {
        throw new UnauthorizedError('User not found or inactive');
      }

      const permissions = await usuarioRepository.getPermissions(user.id);
      const newAccessToken = this._generateAccessToken(user, permissions);

      this.refreshTokens.delete(refreshToken);

      return {
        data: {
          accessToken: newAccessToken,
          expiresIn: 900,
        },
      };
    } catch (error) {
      if (error instanceof UnauthorizedError) throw error;
      throw new UnauthorizedError('Invalid refresh token');
    }
  }

  async logout(userId, refreshToken) {
    if (refreshToken) {
      this.refreshTokens.delete(refreshToken);
    }
  }

  async setup2FA(userId) {
    const speakeasy = require('speakeasy');
    const qrcode = require('qrcode');

    const secret = speakeasy.generateSecret({
      name: `${process.env.TOTP_ISSUER || 'TMS-Enterprise'}:${userId}`,
    });

    const { usuarioRepository } = require('../../infrastructure/database/repositories');
    await usuarioRepository.update(userId, {
      twoFactorSecret: secret.base32,
      twoFactorEnabled: false,
    });

    const qrCodeUrl = await qrcode.toDataURL(secret.otpauth_url);

    return {
      data: {
        secret: secret.base32,
        qrCode: qrCodeUrl,
      },
    };
  }

  async verify2FA(userId, token) {
    const speakeasy = require('speakeasy');
    const { usuarioRepository } = require('../../infrastructure/database/repositories');
    const user = await usuarioRepository.findById(userId);

    const verified = speakeasy.totp.verify({
      secret: user.twoFactorSecret,
      encoding: 'base32',
      token,
    });

    if (!verified) {
      throw new ValidationError('Invalid 2FA token');
    }

    await usuarioRepository.update(userId, { twoFactorEnabled: true });

    return { data: { verified: true } };
  }

  async resetPassword(email, token, newPassword) {
    const { usuarioRepository } = require('../../infrastructure/database/repositories');
    const user = await usuarioRepository.findByEmail(email);

    if (!user) {
      throw new ValidationError('User not found');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    await usuarioRepository.update(user.id, { password: hashedPassword });
  }

  async changePassword(userId, currentPassword, newPassword) {
    const { usuarioRepository } = require('../../infrastructure/database/repositories');
    const user = await usuarioRepository.findById(userId);

    const isValid = await bcrypt.compare(currentPassword, user.password);
    if (!isValid) {
      throw new ValidationError('Current password is incorrect');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    await usuarioRepository.update(userId, { password: hashedPassword });
  }

  async getCurrentUser(userId) {
    const { usuarioRepository } = require('../../infrastructure/database/repositories');
    const user = await usuarioRepository.findById(userId, {
      include: ['rol', 'agencia'],
    });

    if (!user) {
      throw new UnauthorizedError('User not found');
    }

    const permissions = await usuarioRepository.getPermissions(userId);

    return {
      id: user.id,
      email: user.email,
      nombre: user.nombre,
      apellido: user.apellido,
      role: user.rol?.codigo,
      roleName: user.rol?.nombre,
      permissions,
      agencia: user.agencia,
      twoFactorEnabled: user.twoFactorEnabled,
      ultimoAcceso: user.ultimoAcceso,
    };
  }

  _generateAccessToken(user, permissions = []) {
    return jwt.sign(
      {
        sub: user.id,
        email: user.email,
        role: user.rol?.codigo,
        permissions,
      agenciaId: user.agencia_id || user.agenciaId,
      terceroId: user.tercero_id || user.terceroId,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '15m',
        issuer: process.env.JWT_ISSUER || 'tms-enterprise',
      },
    );
  }

  _generateRefreshToken(user) {
    return jwt.sign(
      { sub: user.id },
      process.env.JWT_REFRESH_SECRET,
      {
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
        issuer: process.env.JWT_ISSUER || 'tms-enterprise',
      },
    );
  }

  async _recordFailedAttempt(userId) {
    const { usuarioRepository } = require('../../infrastructure/database/repositories');
    await usuarioRepository.incrementFailedAttempts(userId);
  }
}

module.exports = new AuthService();
