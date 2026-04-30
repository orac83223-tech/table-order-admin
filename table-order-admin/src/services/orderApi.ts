import apiClient from './apiClient';
import type {
  ApiResponse,
  TableOrders,
  OrderStatusChangeResponse,
  OrderDeleteResponse,
  OrderHistory,
  OrderStatus,
} from '@/types';

export const orderApi = {
  getTableOrders: async (tableId: number): Promise<ApiResponse<TableOrders>> => {
    const response = await apiClient.get<ApiResponse<TableOrders>>('/admin/orders', {
      params: { tableId },
    });
    return response.data;
  },

  changeOrderStatus: async (
    orderId: number,
    status: OrderStatus,
  ): Promise<ApiResponse<OrderStatusChangeResponse>> => {
    const response = await apiClient.put<ApiResponse<OrderStatusChangeResponse>>(
      `/admin/orders/${orderId}/status`,
      { status },
    );
    return response.data;
  },

  deleteOrder: async (orderId: number): Promise<ApiResponse<OrderDeleteResponse>> => {
    const response = await apiClient.delete<ApiResponse<OrderDeleteResponse>>(
      `/admin/orders/${orderId}`,
    );
    return response.data;
  },

  getOrderHistory: async (
    tableId?: number,
    date?: string,
  ): Promise<ApiResponse<OrderHistory[]>> => {
    const params: Record<string, string | number> = {};
    if (tableId) params.tableId = tableId;
    if (date) params.date = date;
    const response = await apiClient.get<ApiResponse<OrderHistory[]>>('/admin/orders/history', {
      params,
    });
    return response.data;
  },
};
