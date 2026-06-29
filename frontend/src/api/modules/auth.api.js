import axiosInstance from '../axiosInstance';

export const authApi = {
  login: (email, password) =>
    axiosInstance.post('/auth/login', { email, password }),

  logout: (refreshToken) =>
    axiosInstance.post('/auth/logout', { refreshToken }),

  refresh: (refreshToken) =>
    axiosInstance.post('/auth/refresh', { refreshToken }),

  getMe: () =>
    axiosInstance.get('/auth/me'),

  setup2FA: (method = 'totp') =>
    axiosInstance.post('/auth/2fa/setup', { method }),

  verify2FA: (token) =>
    axiosInstance.post('/auth/2fa/verify', { token }),

  changePassword: (currentPassword, newPassword) =>
    axiosInstance.post('/auth/password/change', { currentPassword, newPassword }),

  resetPassword: (email) =>
    axiosInstance.post('/auth/password/reset', { email }),
};
