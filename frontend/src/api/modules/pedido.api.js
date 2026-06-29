import axiosInstance from '../axiosInstance';

export const pedidoApi = {
  list: (params = {}) =>
    axiosInstance.get('/pedidos', { params }),

  getById: (id) =>
    axiosInstance.get(`/pedidos/${id}`),

  create: (data) =>
    axiosInstance.post('/pedidos', data),

  update: (id, data) =>
    axiosInstance.put(`/pedidos/${id}`, data),

  delete: (id) =>
    axiosInstance.delete(`/pedidos/${id}`),
};
