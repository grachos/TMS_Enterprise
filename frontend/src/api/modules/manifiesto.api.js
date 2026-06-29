import axiosInstance from '../axiosInstance';

export const manifiestoApi = {
  list: (params = {}) =>
    axiosInstance.get('/manifiestos', { params }),

  getById: (id) =>
    axiosInstance.get(`/manifiestos/${id}`),

  consolidar: (data) =>
    axiosInstance.post('/manifiestos/consolidar', data),

  despachar: (id) =>
    axiosInstance.patch(`/manifiestos/${id}/despachar`),

  completar: (id) =>
    axiosInstance.patch(`/manifiestos/${id}/completar`),

  anular: (id) =>
    axiosInstance.patch(`/manifiestos/${id}/anular`),
};
