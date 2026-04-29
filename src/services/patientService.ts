import apiClient from './api';
import { Patient, ApiResponse, PaginationParams } from '../types';

export const patientService = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<ApiResponse<Patient[]>>('/patients', { params }),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Patient>>(`/patients/${id}`),

  create: (data: Omit<Patient, 'id' | 'createdAt'>) =>
    apiClient.post<ApiResponse<Patient>>('/patients', data),

  update: (id: string, data: Partial<Patient>) =>
    apiClient.put<ApiResponse<Patient>>(`/patients/${id}`, data),

  delete: (id: string) =>
    apiClient.delete<ApiResponse<void>>(`/patients/${id}`),
};
