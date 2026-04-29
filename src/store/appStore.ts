import { create } from 'zustand';
import { User, DashboardStats } from '../types';

interface AppState {
  user: User | null;
  isLoading: boolean;
  dashboardStats: DashboardStats | null;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setDashboardStats: (stats: DashboardStats) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: {
    id: '1',
    name: 'Dr. Admin',
    email: 'admin@noqmphr.com',
    role: 'Admin',
    phone: '+1 234 567 8900',
  },
  isLoading: false,
  dashboardStats: {
    totalPatients: 1248,
    activeDoctors: 24,
    todayTokens: 186,
    pendingQueue: 42,
    totalRevenue: 52400,
    completedToday: 144,
  },
  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
  setDashboardStats: (dashboardStats) => set({ dashboardStats }),
}));
