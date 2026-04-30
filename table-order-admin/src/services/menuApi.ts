import apiClient from './apiClient';
import type { ApiResponse, Menu, MenuCreateRequest, MenuUpdateRequest, MenuOrderItem } from '@/types';

export const menuApi = {
  getMenus: async (categoryId?: number): Promise<ApiResponse<Menu[]>> => {
    const params: Record<string, number> = {};
    if (categoryId) params.category = categoryId;
    const response = await apiClient.get<ApiResponse<Menu[]>>('/menus', { params });
    return response.data;
  },

  createMenu: async (data: MenuCreateRequest): Promise<ApiResponse<Menu>> => {
    const response = await apiClient.post<ApiResponse<Menu>>('/admin/menus', data);
    return response.data;
  },

  updateMenu: async (id: number, data: MenuUpdateRequest): Promise<ApiResponse<Menu>> => {
    const response = await apiClient.put<ApiResponse<Menu>>(`/admin/menus/${id}`, data);
    return response.data;
  },

  deleteMenu: async (id: number): Promise<ApiResponse<null>> => {
    const response = await apiClient.delete<ApiResponse<null>>(`/admin/menus/${id}`);
    return response.data;
  },

  updateMenuOrder: async (items: MenuOrderItem[]): Promise<ApiResponse<null>> => {
    const response = await apiClient.put<ApiResponse<null>>('/admin/menus/order', {
      menuOrders: items,
    });
    return response.data;
  },
};
