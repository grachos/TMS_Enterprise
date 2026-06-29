import axiosInstance from '../axiosInstance';

export const clienteApi = {
  list: (params = {}) =>
    axiosInstance.get('/clientes', { params }),

  getById: (id) =>
    axiosInstance.get(`/clientes/${id}`),

  create: (data) =>
    axiosInstance.post('/clientes', data),

  update: (id, data) =>
    axiosInstance.put(`/clientes/${id}`, data),

  toggleEstado: (id, activo) =>
    axiosInstance.patch(`/clientes/${id}/estado`, { activo }),

  getSedes: (clienteId) =>
    axiosInstance.get(`/clientes/${clienteId}/sedes`),

  createSede: (clienteId, data) =>
    axiosInstance.post(`/clientes/${clienteId}/sedes`, data),
};
