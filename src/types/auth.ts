export interface RegisterData {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
  jobTitle?: string;
  company?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface ChangePasswordData {
  oldPassword: string;
  newPassword: string;
}

export interface AuthResponse {
  token: string;
  message?: string;
}
