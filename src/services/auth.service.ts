import axios from "axios";
import type { RegisterData, AuthResponse, LoginData, ChangePasswordData } from "../types/auth";

export const registerUser = async (data: RegisterData): Promise<AuthResponse> => {
  try {
    const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/register`, data, { withCredentials: true });
    localStorage.setItem("token", response.data.token);

    return response.data;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw error.response?.data?.message || 'Registration failed';
  }
};

export const loginUser = async (data: LoginData): Promise<AuthResponse> => {
  try {
    const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/login`, data, { withCredentials: true });
    localStorage.setItem("token", response.data.token);

    return response.data;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw error.response?.data?.message || 'Login failed';
  }
};

export const logout = async () => {
  try {
    await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/logout`, {}, { withCredentials: true });
    localStorage.removeItem("token");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw error.response?.data?.message || 'Logout failed';
  }
};

export const changePassword = async (data: ChangePasswordData) => {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_API_BASE_URL}/api/auth/change-password`, 
      data, 
      { withCredentials: true }
    );

    console.warn("response", response);
    
    return response.data;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw error.response?.data?.message || 'Failed to change password';
  }
};