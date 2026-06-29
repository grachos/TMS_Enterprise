import axiosInstance from '../axiosInstance';

export const conductorApi = {
  list: (params = {}) =>
    axiosInstance.get('/conductores', { params }),

  getById: (id) =>
    axiosInstance.get(`/conductores/${id}`),

  create: (data) =>
    axiosInstance.post('/conductores', data),

  update: (id, data) =>
    axiosInstance.put(`/conductores/${id}`, data),

  trabajar: (id, activo) =>
    axiosInstance.patch(`/conductores/${id}/trabajar`, { activo }),

  delete: (id) =>
    axiosInstance.delete(`/conductores/${id}`),
};
