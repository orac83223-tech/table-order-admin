import apiClient from './apiClient';
import type { ApiResponse, Category } from '@/types';

export const categoryApi = {
  getCategories: async (): Promise<ApiResponse<Category[]>> => {
    const response = await apiClient.get<ApiResponse<Category[]>>('/categories');
    return response.data;
  },

  createCategory: async (name: string): Promise<ApiResponse<Category>> => {
    const response = await apiClient.post<ApiResponse<Category>>('/admin/categories', { name });
    return response.data;
  },

  updateCategory: async (id: number, name: string): Promise<ApiResponse<Category>> => {
    const response = await apiClient.put<ApiResponse<Category>>(`/admin/categories/${id}`, {
      name,
    });
    return response.data;
  },

  deleteCategory: async (id: number): Promise<ApiResponse<null>> => {
    const response = await apiClient.delete<ApiResponse<null>>(`/admin/categories/${id}`);
    return response.data;
  },
};
