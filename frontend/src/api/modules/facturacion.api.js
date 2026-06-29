import axiosInstance from '../axiosInstance';

export const facturacionApi = {
  list: (params = {}) =>
    axiosInstance.get('/facturacion', { params }),

  getById: (id) =>
    axiosInstance.get(`/facturacion/${id}`),

  create: (data) =>
    axiosInstance.post('/facturacion', data),

  update: (id, data) =>
    axiosInstance.put(`/facturacion/${id}`, data),

  delete: (id) =>
    axiosInstance.delete(`/facturacion/${id}`),
};
