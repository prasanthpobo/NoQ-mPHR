import { create } from 'zustand';
import { Doctor } from '../types';
import { doctorService } from '../services/doctorService';

interface DoctorState {
  doctors: Doctor[];
  selectedDoctor: Doctor | null;
  isLoading: boolean;
  error: string | null;
  fetchDoctors: () => Promise<void>;
  fetchDoctor: (id: string) => Promise<void>;
  addDoctor: (data: Omit<Doctor, 'id'>) => Promise<void>;
  updateDoctor: (id: string, data: Partial<Doctor>) => Promise<void>;
  deleteDoctor: (id: string) => Promise<void>;
  setSelectedDoctor: (doctor: Doctor | null) => void;
}

const MOCK_DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiologist',
    department: 'Cardiology',
    phone: '+1 234 567 8901',
    email: 'sarah.johnson@noqmphr.com',
    experience: 12,
    rating: 4.8,
    status: 'Active',
    totalPatients: 320,
    reviewsCount: 148,
    consultationFee: 150,
    qualifications: ['MBBS', 'MD Cardiology', 'DM'],
    about: 'Experienced cardiologist specializing in interventional cardiology.',
    availability: [
      { day: 'Monday', isAvailable: true, startTime: '09:00', endTime: '17:00', slots: 20 },
      { day: 'Tuesday', isAvailable: true, startTime: '09:00', endTime: '17:00', slots: 20 },
      { day: 'Wednesday', isAvailable: false, startTime: '09:00', endTime: '17:00', slots: 0 },
      { day: 'Thursday', isAvailable: true, startTime: '09:00', endTime: '17:00', slots: 20 },
      { day: 'Friday', isAvailable: true, startTime: '09:00', endTime: '13:00', slots: 10 },
      { day: 'Saturday', isAvailable: false, startTime: '09:00', endTime: '13:00', slots: 0 },
      { day: 'Sunday', isAvailable: false, startTime: '09:00', endTime: '13:00', slots: 0 },
    ],
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Neurologist',
    department: 'Neurology',
    phone: '+1 234 567 8902',
    email: 'michael.chen@noqmphr.com',
    experience: 8,
    rating: 4.6,
    status: 'Active',
    totalPatients: 210,
    reviewsCount: 97,
    consultationFee: 130,
    qualifications: ['MBBS', 'MD Neurology'],
    about: 'Specialist in treating complex neurological disorders.',
    availability: [
      { day: 'Monday', isAvailable: true, startTime: '10:00', endTime: '18:00', slots: 18 },
      { day: 'Tuesday', isAvailable: true, startTime: '10:00', endTime: '18:00', slots: 18 },
      { day: 'Wednesday', isAvailable: true, startTime: '10:00', endTime: '18:00', slots: 18 },
      { day: 'Thursday', isAvailable: false, startTime: '10:00', endTime: '18:00', slots: 0 },
      { day: 'Friday', isAvailable: true, startTime: '10:00', endTime: '14:00', slots: 10 },
      { day: 'Saturday', isAvailable: false, startTime: '10:00', endTime: '14:00', slots: 0 },
      { day: 'Sunday', isAvailable: false, startTime: '10:00', endTime: '14:00', slots: 0 },
    ],
  },
  {
    id: '3',
    name: 'Dr. Emily Patel',
    specialization: 'Pediatrician',
    department: 'Pediatrics',
    phone: '+1 234 567 8903',
    email: 'emily.patel@noqmphr.com',
    experience: 6,
    rating: 4.9,
    status: 'On Leave',
    totalPatients: 450,
    reviewsCount: 210,
    consultationFee: 100,
    qualifications: ['MBBS', 'MD Pediatrics', 'Fellowship'],
    about: 'Passionate pediatrician dedicated to child health and wellness.',
    availability: [
      { day: 'Monday', isAvailable: true, startTime: '08:00', endTime: '16:00', slots: 25 },
      { day: 'Tuesday', isAvailable: true, startTime: '08:00', endTime: '16:00', slots: 25 },
      { day: 'Wednesday', isAvailable: true, startTime: '08:00', endTime: '16:00', slots: 25 },
      { day: 'Thursday', isAvailable: true, startTime: '08:00', endTime: '16:00', slots: 25 },
      { day: 'Friday', isAvailable: true, startTime: '08:00', endTime: '12:00', slots: 12 },
      { day: 'Saturday', isAvailable: true, startTime: '09:00', endTime: '13:00', slots: 15 },
      { day: 'Sunday', isAvailable: false, startTime: '09:00', endTime: '13:00', slots: 0 },
    ],
  },
];

export const useDoctorStore = create<DoctorState>((set, get) => ({
  doctors: MOCK_DOCTORS,
  selectedDoctor: null,
  isLoading: false,
  error: null,

  fetchDoctors: async () => {
    set({ isLoading: true, error: null });
    try {
      // const response = await doctorService.getAll();
      // set({ doctors: response.data.data });
      set({ doctors: MOCK_DOCTORS });
    } catch (e: unknown) {
      set({ error: e instanceof Error ? e.message : 'Failed to fetch doctors' });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchDoctor: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const doctor = get().doctors.find((d) => d.id === id) || null;
      set({ selectedDoctor: doctor });
    } catch (e: unknown) {
      set({ error: e instanceof Error ? e.message : 'Failed to fetch doctor' });
    } finally {
      set({ isLoading: false });
    }
  },

  addDoctor: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const newDoctor: Doctor = { ...data, id: Date.now().toString() };
      set((state) => ({ doctors: [...state.doctors, newDoctor] }));
    } catch (e: unknown) {
      set({ error: e instanceof Error ? e.message : 'Failed to add doctor' });
    } finally {
      set({ isLoading: false });
    }
  },

  updateDoctor: async (id, data) => {
    set({ isLoading: true, error: null });
    try {
      set((state) => ({
        doctors: state.doctors.map((d) => (d.id === id ? { ...d, ...data } : d)),
      }));
    } catch (e: unknown) {
      set({ error: e instanceof Error ? e.message : 'Failed to update doctor' });
    } finally {
      set({ isLoading: false });
    }
  },

  deleteDoctor: async (id) => {
    set({ isLoading: true, error: null });
    try {
      set((state) => ({
        doctors: state.doctors.filter((d) => d.id !== id),
      }));
    } catch (e: unknown) {
      set({ error: e instanceof Error ? e.message : 'Failed to delete doctor' });
    } finally {
      set({ isLoading: false });
    }
  },

  setSelectedDoctor: (doctor) => set({ selectedDoctor: doctor }),
}));
