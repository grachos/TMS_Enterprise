import axiosInstance from '../axiosInstance';

export const remesaApi = {
  list: (params = {}) =>
    axiosInstance.get('/remesas', { params }),

  getById: (id) =>
    axiosInstance.get(`/remesas/${id}`),

  create: (data) =>
    axiosInstance.post('/remesas', data),

  update: (id, data) =>
    axiosInstance.put(`/remesas/${id}`, data),

  cambiarEstado: (id, estado) =>
    axiosInstance.patch(`/remesas/${id}/estado`, { estado }),

  anular: (id, motivo) =>
    axiosInstance.patch(`/remesas/${id}/anular`, { motivo }),

  delete: (id) =>
    axiosInstance.delete(`/remesas/${id}`),

  getEstadisticas: () =>
    axiosInstance.get('/remesas/estadisticas'),
};
