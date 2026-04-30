import apiClient from './apiClient';
import type {
  ApiResponse,
  TableInfo,
  TableSetupRequest,
  TableSetupResponse,
  TableCompleteResponse,
} from '@/types';

export const tableApi = {
  getTables: async (): Promise<ApiResponse<TableInfo[]>> => {
    const response = await apiClient.get<ApiResponse<TableInfo[]>>('/admin/tables');
    return response.data;
  },

  setupTable: async (data: TableSetupRequest): Promise<ApiResponse<TableSetupResponse>> => {
    const response = await apiClient.post<ApiResponse<TableSetupResponse>>('/admin/tables', data);
    return response.data;
  },

  completeTable: async (tableId: number): Promise<ApiResponse<TableCompleteResponse>> => {
    const response = await apiClient.post<ApiResponse<TableCompleteResponse>>(
      `/admin/tables/${tableId}/complete`,
    );
    return response.data;
  },
};
