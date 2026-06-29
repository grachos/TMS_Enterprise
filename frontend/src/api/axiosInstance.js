import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach JWT token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('tms-access-token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor - handle errors
axiosInstance.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 - Token expired
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('tms-refresh-token');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          });
          const { accessToken } = response.data.data;
          localStorage.setItem('tms-access-token', accessToken);
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return axiosInstance(originalRequest);
        }
      } catch {
        localStorage.removeItem('tms-access-token');
        localStorage.removeItem('tms-refresh-token');
        window.location.href = '/login';
        return Promise.reject(error);
      }
    }

    // Handle 403 - Forbidden
    if (error.response?.status === 403) {
      toast.error('No tienes permisos para realizar esta acción');
    }

    // Handle 429 - Rate limit
    if (error.response?.status === 429) {
      toast.error('Demasiadas solicitudes. Intenta de nuevo en un momento');
    }

    // Handle network errors
    if (!error.response) {
      toast.error('Error de conexión. Verifica tu red');
    }

    return Promise.reject(error.response?.data || error);
  },
);

export default axiosInstance;
