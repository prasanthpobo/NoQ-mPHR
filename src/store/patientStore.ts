import { create } from 'zustand';
import { Patient } from '../types';

interface PatientState {
  patients: Patient[];
  selectedPatient: Patient | null;
  isLoading: boolean;
  error: string | null;
  fetchPatients: () => Promise<void>;
  addPatient: (data: Omit<Patient, 'id' | 'createdAt'>) => Promise<void>;
  updatePatient: (id: string, data: Partial<Patient>) => Promise<void>;
  deletePatient: (id: string) => Promise<void>;
  setSelectedPatient: (patient: Patient | null) => void;
}

const MOCK_PATIENTS: Patient[] = [
  {
    id: '1', name: 'John Doe', age: 35, gender: 'Male',
    phone: '+1 555 0101', email: 'john.doe@email.com',
    bloodGroup: 'O+', address: '123 Main St, New York',
    createdAt: '2024-01-15', lastVisit: '2024-06-10', status: 'Active',
  },
  {
    id: '2', name: 'Jane Smith', age: 28, gender: 'Female',
    phone: '+1 555 0102', email: 'jane.smith@email.com',
    bloodGroup: 'A+', address: '456 Oak Ave, Boston',
    createdAt: '2024-02-20', lastVisit: '2024-06-15', status: 'Active',
  },
  {
    id: '3', name: 'Robert Brown', age: 52, gender: 'Male',
    phone: '+1 555 0103', bloodGroup: 'B-',
    address: '789 Pine Rd, Chicago',
    createdAt: '2024-03-05', lastVisit: '2024-05-30', status: 'Active',
  },
  {
    id: '4', name: 'Maria Garcia', age: 44, gender: 'Female',
    phone: '+1 555 0104', email: 'maria.garcia@email.com',
    bloodGroup: 'AB+', address: '321 Elm St, Miami',
    createdAt: '2024-04-10', status: 'Inactive',
  },
  {
    id: '5', name: 'James Wilson', age: 61, gender: 'Male',
    phone: '+1 555 0105', bloodGroup: 'O-',
    address: '654 Maple Dr, Seattle',
    createdAt: '2024-05-01', lastVisit: '2024-06-18', status: 'Active',
  },
];

export const usePatientStore = create<PatientState>((set) => ({
  patients: MOCK_PATIENTS,
  selectedPatient: null,
  isLoading: false,
  error: null,

  fetchPatients: async () => {
    set({ isLoading: true, error: null });
    try {
      set({ patients: MOCK_PATIENTS });
    } catch (e: unknown) {
      set({ error: e instanceof Error ? e.message : 'Failed to fetch patients' });
    } finally {
      set({ isLoading: false });
    }
  },

  addPatient: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const newPatient: Patient = {
        ...data,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      set((state) => ({ patients: [...state.patients, newPatient] }));
    } catch (e: unknown) {
      set({ error: e instanceof Error ? e.message : 'Failed to add patient' });
    } finally {
      set({ isLoading: false });
    }
  },

  updatePatient: async (id, data) => {
    set((state) => ({
      patients: state.patients.map((p) => (p.id === id ? { ...p, ...data } : p)),
    }));
  },

  deletePatient: async (id) => {
    set((state) => ({
      patients: state.patients.filter((p) => p.id !== id),
    }));
  },

  setSelectedPatient: (patient) => set({ selectedPatient: patient }),
}));
