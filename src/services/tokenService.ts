import apiClient from './api';
import { Token, ApiResponse, PaginationParams } from '../types';

export const tokenService = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<ApiResponse<Token[]>>('/tokens', { params }),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Token>>(`/tokens/${id}`),

  book: (data: {
    patientId: string;
    doctorId: string;
    date: string;
    time: string;
    priority: 'Normal' | 'Urgent';
  }) => apiClient.post<ApiResponse<Token>>('/tokens/book', data),

  cancel: (id: string) =>
    apiClient.patch<ApiResponse<Token>>(`/tokens/${id}/cancel`),

  updateStatus: (id: string, status: Token['status']) =>
    apiClient.patch<ApiResponse<Token>>(`/tokens/${id}/status`, { status }),

  getQueue: (doctorId?: string) =>
    apiClient.get<ApiResponse<Token[]>>('/tokens/queue', {
      params: doctorId ? { doctorId } : undefined,
    }),
};
