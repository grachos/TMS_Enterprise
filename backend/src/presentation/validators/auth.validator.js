const { z } = require('zod');

const loginSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email format'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
  }),
});

const refreshSchema = z.object({
  body: z.object({
    refreshToken: z.string().min(1, 'Refresh token is required'),
  }),
});

const passwordResetSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email format'),
    token: z.string().optional(),
    password: z.string().min(6, 'Password must be at least 6 characters').optional(),
  }),
});

const setup2FASchema = z.object({
  body: z.object({
    method: z.enum(['totp', 'email', 'sms']).default('totp'),
  }),
});

const createUserSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8),
    nombre: z.string().min(2),
    apellido: z.string().min(2),
    rolId: z.string().uuid(),
    agenciaId: z.string().uuid().optional(),
    terceroId: z.string().uuid().optional(),
  }),
});

const updateUserSchema = z.object({
  body: z.object({
    email: z.string().email().optional(),
    nombre: z.string().min(2).optional(),
    apellido: z.string().min(2).optional(),
    activo: z.boolean().optional(),
  }),
});

module.exports = {
  loginSchema,
  refreshSchema,
  passwordResetSchema,
  setup2FASchema,
  createUserSchema,
  updateUserSchema,
};
