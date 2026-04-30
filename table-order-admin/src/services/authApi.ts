import apiClient from './apiClient';
import type { ApiResponse, AdminAuth, LoginRequest } from '@/types';

export const authApi = {
  login: async (data: LoginRequest): Promise<ApiResponse<AdminAuth>> => {
    const response = await apiClient.post<ApiResponse<AdminAuth>>('/admin/login', data);
    return response.data;
  },

  logout: async (): Promise<ApiResponse<null>> => {
    const response = await apiClient.post<ApiResponse<null>>('/admin/logout');
    return response.data;
  },
};
