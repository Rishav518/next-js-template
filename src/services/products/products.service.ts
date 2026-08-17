import { apiClient } from '@/services/api/client';
import type { ApiResponse, PaginatedResponse, PaginationParams } from '@/types/api';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
}

export const productsService = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<PaginatedResponse<Product>>('/products', { params }),
  getById: (id: string) =>
    apiClient.get<ApiResponse<Product>>(`/products/${id}`),
  create: (data: CreateProductDto) =>
    apiClient.post<ApiResponse<Product>>('/products', data),
  update: (id: string, data: Partial<CreateProductDto>) =>
    apiClient.put<ApiResponse<Product>>(`/products/${id}`, data),
  delete: (id: string) =>
    apiClient.delete<ApiResponse<null>>(`/products/${id}`),
};
