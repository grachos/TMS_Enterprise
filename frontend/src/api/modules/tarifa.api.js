import axiosInstance from '../axiosInstance';

export const tarifaApi = {
  list: (params = {}) =>
    axiosInstance.get('/tarifas', { params }),

  getById: (id) =>
    axiosInstance.get(`/tarifas/${id}`),

  create: (data) =>
    axiosInstance.post('/tarifas', data),

  update: (id, data) =>
    axiosInstance.put(`/tarifas/${id}`, data),

  delete: (id) =>
    axiosInstance.delete(`/tarifas/${id}`),
};
