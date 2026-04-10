import api from './api'; // Твоята централизирана инстанция
import { AxiosError } from 'axios';
import type { UpdateUserData, User } from '../types/users';
import type { ApiError } from '../types/error';

// Ако решиш да изнесеш тази функция в utils/error.ts, можеш да я импортираш оттам
const handleApiError = (error: unknown, defaultMessage: string) => {
  const err = error as AxiosError<ApiError>;
  return err.response?.data?.message || defaultMessage;
};

export const getUser = async (): Promise<User> => {
  try {
    const response = await api.get<User>('/api/users/me');
    return response.data;
  } catch (error) {
    throw handleApiError(error, 'Get user details failed');
  }
};

export const updateUser = async (data: UpdateUserData): Promise<User> => {
  try {
    const formData = new FormData();

    if (data.first_name) formData.append('first_name', data.first_name);
    if (data.last_name) formData.append('last_name', data.last_name);
    if (data.jobTitle) formData.append('jobTitle', data.jobTitle);
    if (data.company) formData.append('company', data.company);
    if (data.avatar) formData.append('avatar', data.avatar);
    // const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/users/me`;
    const response = await api.put<User>('/api/users/me', formData);
    return response.data;
  } catch (error: unknown) {
    const err = error as AxiosError<ApiError>;
    throw err.response?.data?.message || 'Update user details failed';
  }
};
