import apiClient from './api';
import { Doctor, ApiResponse, PaginationParams } from '../types';

export const doctorService = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<ApiResponse<Doctor[]>>('/doctors', { params }),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Doctor>>(`/doctors/${id}`),

  create: (data: Omit<Doctor, 'id'>) =>
    apiClient.post<ApiResponse<Doctor>>('/doctors', data),

  update: (id: string, data: Partial<Doctor>) =>
    apiClient.put<ApiResponse<Doctor>>(`/doctors/${id}`, data),

  delete: (id: string) =>
    apiClient.delete<ApiResponse<void>>(`/doctors/${id}`),
};
