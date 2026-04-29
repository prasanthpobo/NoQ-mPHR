// ─── Navigation Types ───────────────────────────────────────────────────────

export type DrawerParamList = {
  Dashboard: undefined;
  Patients: undefined;
  Doctors: undefined;
  Tokens: undefined;
  Reports: undefined;
  Settings: undefined;
  Logout: undefined;
};

export type RootStackParamList = {
  Main: undefined;
  Auth: undefined;
};

export type PatientStackParamList = {
  PatientList: undefined;
  PatientDetail: { patientId: string };
  PatientAdd: undefined;
  PatientEdit: { patientId: string };
};

export type DoctorStackParamList = {
  DoctorList: undefined;
  DoctorDetail: { doctorId: string };
  DoctorAdd: undefined;
  DoctorEdit: { doctorId: string };
};

export type TokenStackParamList = {
  TokenList: undefined;
  TokenBook: undefined;
  Queue: undefined;
};

// ─── Domain Models ──────────────────────────────────────────────────────────

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email?: string;
  bloodGroup?: string;
  address?: string;
  createdAt: string;
  lastVisit?: string;
  status: 'Active' | 'Inactive';
  avatar?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  department: string;
  phone: string;
  email: string;
  experience: number;
  rating: number;
  avatar?: string;
  status: 'Active' | 'Inactive' | 'On Leave';
  availability: DaySchedule[];
  about?: string;
  qualifications?: string[];
  consultationFee?: number;
  totalPatients?: number;
  reviewsCount?: number;
}

export interface DaySchedule {
  day: string;
  isAvailable: boolean;
  startTime: string;
  endTime: string;
  slots?: number;
}

export interface Token {
  id: string;
  tokenNumber: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  status: 'Waiting' | 'Called' | 'Serving' | 'Completed' | 'Cancelled';
  priority: 'Normal' | 'Urgent';
  createdAt: string;
}

export interface QueueItem {
  id: string;
  tokenNumber: string;
  patientName: string;
  waitTime: number;
  status: 'Waiting' | 'Called' | 'Serving';
  priority: 'Normal' | 'Urgent';
}

export interface DashboardStats {
  totalPatients: number;
  activeDoctors: number;
  todayTokens: number;
  pendingQueue: number;
  totalRevenue?: number;
  completedToday?: number;
}

export interface Report {
  id: string;
  title: string;
  type: 'Patient' | 'Doctor' | 'Token' | 'Revenue';
  date: string;
  data: unknown;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Doctor' | 'Receptionist';
  avatar?: string;
  phone?: string;
}

// ─── API Response Types ──────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  total?: number;
  page?: number;
  pageSize?: number;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
  search?: string;
}
