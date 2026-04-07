import axios, { AxiosError } from 'axios';
import type { UpdateUserData, User } from '../types/users';
import type { ApiError } from './error';

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/users/me`;

export const getUser = async (): Promise<User> => {
  try {
    const response = await axios.get<User>(BASE_URL, { withCredentials: true });
    return response.data;
  } catch (error: unknown) {
    const err = error as AxiosError<ApiError>;
    throw err.response?.data?.message || 'Get user details failed';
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

    const response = await axios.put<User>(BASE_URL, formData, { withCredentials: true });
    return response.data;
  } catch (error: unknown) {
    const err = error as AxiosError<ApiError>;
    throw err.response?.data?.message || 'Update user details failed';
  }
};
