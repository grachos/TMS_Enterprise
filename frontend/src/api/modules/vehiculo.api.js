import axiosInstance from '../axiosInstance';

export const vehiculoApi = {
  list: (params = {}) =>
    axiosInstance.get('/vehiculos', { params }),

  getById: (id) =>
    axiosInstance.get(`/vehiculos/${id}`),

  create: (data) =>
    axiosInstance.post('/vehiculos', data),

  update: (id, data) =>
    axiosInstance.put(`/vehiculos/${id}`, data),

  toggleActivo: (id, activo) =>
    axiosInstance.patch(`/vehiculos/${id}/toggle-activo`, { activo }),

  delete: (id) =>
    axiosInstance.delete(`/vehiculos/${id}`),
};
