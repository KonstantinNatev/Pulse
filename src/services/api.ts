import axios from 'axios';

// Axios instance configured with base URL and credentials.
// Using an instance allows us to isolate API logic from global axios settings.
//
// Without VITE_API_BASE_URL (or with VITE_USE_MOCK=true) the app runs in demo mode:
// requests are answered by an in-browser mock backend (src/mock), so no server is needed.
// To use the real backend, set VITE_API_BASE_URL=http://localhost:3000 in .env
export const USE_MOCK_API =
  import.meta.env.VITE_USE_MOCK === 'true' || !import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: USE_MOCK_API ? undefined : import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  // Loaded lazily, so the mock code is not part of the bundle when a real backend is used
  adapter: USE_MOCK_API
    ? (config) => import('../mock/mockAdapter').then((m) => m.mockAdapter(config))
    : undefined,
});

if (USE_MOCK_API) {
  console.info('[Pulse] Demo mode: using the in-browser mock backend (no server needed).');
}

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
