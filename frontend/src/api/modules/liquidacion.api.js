import axiosInstance from '../axiosInstance';

export const liquidacionApi = {
  list: (params = {}) =>
    axiosInstance.get('/liquidaciones', { params }),

  getById: (id) =>
    axiosInstance.get(`/liquidaciones/${id}`),

  create: (data) =>
    axiosInstance.post('/liquidaciones', data),

  update: (id, data) =>
    axiosInstance.put(`/liquidaciones/${id}`, data),

  delete: (id) =>
    axiosInstance.delete(`/liquidaciones/${id}`),
};
