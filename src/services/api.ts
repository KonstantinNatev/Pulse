import axios from 'axios';

// Axios instance configured with base URL and credentials.
// Using an instance allows us to isolate API logic from global axios settings.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
});

// Request Interceptor:
// Automatically injects the JWT token into the headers of every outgoing request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response Interceptor:
// Handles global API responses and error states.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Centralized handling for 401 Unauthorized errors (e.g., expired tokens)
    if (error.response?.status === 401) {
      localStorage.removeItem('token');

      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      } 
    }

    console.warn('INTERCEPTOR', error);

    const message =
      error.response?.data?.message || error.message || 'An unexpected error occurred';

    console.warn('INTERCEPTOR 22222', message);

    return Promise.reject(message);
  }
);

export default api;
