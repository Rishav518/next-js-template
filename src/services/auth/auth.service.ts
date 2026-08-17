import { apiClient } from '@/services/api/client';
import type { ApiResponse } from '@/types/api';
import type { AuthUser } from '@/store/auth.store';

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}

export const authService = {
  login: (data: LoginDto) =>
    apiClient.post<ApiResponse<AuthResponse>>('/auth/login', data),
  register: (data: RegisterDto) =>
    apiClient.post<ApiResponse<AuthResponse>>('/auth/register', data),
  logout: () => apiClient.post<ApiResponse<null>>('/auth/logout'),
  me: () => apiClient.get<ApiResponse<AuthUser>>('/auth/me'),
};
