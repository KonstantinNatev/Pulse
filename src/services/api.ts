import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
});

// Интерсептор за автоматично добавяне на токена към всяка заявка
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Глобален интерсептор за грешки
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Тук можеш да хендълнеш 401 (Unauthorized) централизирано
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
