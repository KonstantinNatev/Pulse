import type { RegisterData, AuthResponse, LoginData, ChangePasswordData } from '../types/auth';

import api from './api';

const handleApiError = (error: unknown, defaultMessage: string) => {
  const err = error as string;
  return new Error(err || defaultMessage);
};

export const registerUser = async (data: RegisterData): Promise<AuthResponse> => {
  try {
    const response = await api.post<AuthResponse>('/api/auth/register', data);
    localStorage.setItem('token', response.data.token);
    return response.data;
  } catch (error) {
    throw handleApiError(error, 'Registration failed');
  }
};

export const loginUser = async (data: LoginData): Promise<AuthResponse> => {
  try {
    const response = await api.post<AuthResponse>('/api/auth/login', data);
    localStorage.setItem('token', response.data.token);
    return response.data;
  } catch (error) {
    throw handleApiError(error, 'Login failed');
  }
};

export const logout = async (): Promise<void> => {
  try {
    await api.post('/api/auth/logout');
  } catch (error) {
    console.error('Logout request failed', error);
  } finally {
    // Always we need to remove the token even the server throw error
    localStorage.removeItem('token');
    // Drop cached API responses (PWA offline cache) so the next user on this
    // device cannot see the previous user's data while offline
    if ('caches' in window) {
      await caches.delete('api-cache');
    }
  }
};

export const changePassword = async (data: ChangePasswordData) => {
  try {
    const response = await api.post('/api/auth/change-password', data);
    return response.data;
  } catch (error) {
    throw handleApiError(error, 'Change password failed');
  }
};
