const bcrypt = require('bcrypt');

jest.mock('../../../src/infrastructure/database/repositories', () => ({
  usuarioRepository: {
    findByEmail: jest.fn(),
    findById: jest.fn(),
    getPermissions: jest.fn(),
    updateLastLogin: jest.fn(),
    update: jest.fn(),
    incrementFailedAttempts: jest.fn(),
  },
}));

const { usuarioRepository } = require('../../../src/infrastructure/database/repositories');
const authService = require('../../../src/application/services/auth.service');

describe('AuthService', () => {
  const mockUser = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    email: 'test@tms.com',
    password: bcrypt.hashSync('password123', 10),
    nombre: 'Admin',
    apellido: 'Test',
    activo: true,
    rol: { codigo: 'admin' },
    rol_id: 'role-123',
    agenciaId: 'agencia-123',
    twoFactorEnabled: false,
  };

  const mockPermissions = ['ver:dashboard', 'crear:remesas'];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should login successfully with valid credentials', async () => {
      usuarioRepository.findByEmail.mockResolvedValue(mockUser);
      usuarioRepository.getPermissions.mockResolvedValue(mockPermissions);
      usuarioRepository.updateLastLogin.mockResolvedValue(true);

      const result = await authService.login('test@tms.com', 'password123');

      expect(result.data).toBeDefined();
      expect(result.data.accessToken).toBeDefined();
      expect(result.data.refreshToken).toBeDefined();
      expect(result.data.user.email).toBe('test@tms.com');
      expect(result.data.user.role).toBe('admin');
      expect(usuarioRepository.findByEmail).toHaveBeenCalledWith('test@tms.com');
      expect(usuarioRepository.updateLastLogin).toHaveBeenCalledWith(mockUser.id);
    });

    it('should throw error with invalid email', async () => {
      usuarioRepository.findByEmail.mockResolvedValue(null);

      await expect(authService.login('invalid@tms.com', 'password123'))
        .rejects.toThrow('Invalid credentials');
    });

    it('should throw error with inactive user', async () => {
      usuarioRepository.findByEmail.mockResolvedValue({ ...mockUser, activo: false });

      await expect(authService.login('test@tms.com', 'password123'))
        .rejects.toThrow('Account is disabled');
    });

    it('should throw error with invalid password', async () => {
      usuarioRepository.findByEmail.mockResolvedValue(mockUser);
      usuarioRepository.getPermissions.mockResolvedValue(mockPermissions);

      await expect(authService.login('test@tms.com', 'wrongpassword'))
        .rejects.toThrow('Invalid credentials');
    });
  });

  describe('refresh', () => {
    it('should generate new access token with valid refresh token', async () => {
      usuarioRepository.findByEmail.mockResolvedValue(mockUser);
      usuarioRepository.getPermissions.mockResolvedValue(mockPermissions);
      usuarioRepository.updateLastLogin.mockResolvedValue(true);

      const loginResult = await authService.login('test@tms.com', 'password123');
      const refreshToken = loginResult.data.refreshToken;

      usuarioRepository.findById.mockResolvedValue(mockUser);

      const result = await authService.refresh(refreshToken);

      expect(result.data.accessToken).toBeDefined();
      expect(typeof result.data.accessToken).toBe('string');
    });

    it('should throw error with invalid refresh token', async () => {
      await expect(authService.refresh('invalid-token'))
        .rejects.toThrow('Invalid or expired refresh token');
    });
  });

  describe('changePassword', () => {
    it('should change password successfully', async () => {
      usuarioRepository.findById.mockResolvedValue(mockUser);
      usuarioRepository.update.mockResolvedValue(true);

      await authService.changePassword(mockUser.id, 'password123', 'newpassword123');

      expect(usuarioRepository.update).toHaveBeenCalledWith(
        mockUser.id,
        expect.objectContaining({ password: expect.any(String) }),
      );
    });

    it('should throw error with wrong current password', async () => {
      usuarioRepository.findById.mockResolvedValue(mockUser);

      await expect(authService.changePassword(mockUser.id, 'wrongpassword', 'newpassword'))
        .rejects.toThrow('Current password is incorrect');
    });
  });

  describe('getCurrentUser', () => {
    it('should return user data', async () => {
      usuarioRepository.findById.mockResolvedValue({
        ...mockUser,
        agencia: { id: 'agencia-123', nombre: 'Agencia Test' },
      });
      usuarioRepository.getPermissions.mockResolvedValue(mockPermissions);

      const result = await authService.getCurrentUser(mockUser.id);

      expect(result.email).toBe('test@tms.com');
      expect(result.nombre).toBe('Admin');
      expect(result.role).toBe('admin');
      expect(Array.isArray(result.permissions)).toBe(true);
    });

    it('should throw error when user not found', async () => {
      usuarioRepository.findById.mockResolvedValue(null);

      await expect(authService.getCurrentUser('non-existent'))
        .rejects.toThrow('User not found');
    });
  });
});
