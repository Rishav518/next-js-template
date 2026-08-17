import { apiClient } from '@/services/api/client';
import type { ApiResponse, PaginatedResponse, PaginationParams } from '@/types/api';
import type { AuthUser } from '@/store/auth.store';

export interface UpdateUserDto {
  name?: string;
  email?: string;
}

export const usersService = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<PaginatedResponse<AuthUser>>('/users', { params }),
  getById: (id: string) =>
    apiClient.get<ApiResponse<AuthUser>>(`/users/${id}`),
  update: (id: string, data: UpdateUserDto) =>
    apiClient.put<ApiResponse<AuthUser>>(`/users/${id}`, data),
  delete: (id: string) =>
    apiClient.delete<ApiResponse<null>>(`/users/${id}`),
};
