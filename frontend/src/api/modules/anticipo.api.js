import axiosInstance from '../axiosInstance';

export const anticipoApi = {
  list: (params = {}) =>
    axiosInstance.get('/anticipos', { params }),

  getById: (id) =>
    axiosInstance.get(`/anticipos/${id}`),

  create: (data) =>
    axiosInstance.post('/anticipos', data),

  update: (id, data) =>
    axiosInstance.put(`/anticipos/${id}`, data),

  delete: (id) =>
    axiosInstance.delete(`/anticipos/${id}`),
};
