import { create } from 'zustand';
import { Token, QueueItem } from '../types';

interface TokenState {
  tokens: Token[];
  queue: QueueItem[];
  isLoading: boolean;
  error: string | null;
  fetchTokens: () => Promise<void>;
  bookToken: (data: {
    patientId: string;
    patientName: string;
    doctorId: string;
    doctorName: string;
    department: string;
    date: string;
    time: string;
    priority: 'Normal' | 'Urgent';
  }) => Promise<Token>;
  cancelToken: (id: string) => Promise<void>;
  updateStatus: (id: string, status: Token['status']) => Promise<void>;
}

const MOCK_TOKENS: Token[] = [
  {
    id: '1', tokenNumber: 'T001', patientId: '1', patientName: 'John Doe',
    doctorId: '1', doctorName: 'Dr. Sarah Johnson', department: 'Cardiology',
    date: '2024-06-19', time: '09:00', status: 'Serving', priority: 'Normal',
    createdAt: '2024-06-19T08:45:00',
  },
  {
    id: '2', tokenNumber: 'T002', patientId: '2', patientName: 'Jane Smith',
    doctorId: '1', doctorName: 'Dr. Sarah Johnson', department: 'Cardiology',
    date: '2024-06-19', time: '09:30', status: 'Waiting', priority: 'Normal',
    createdAt: '2024-06-19T09:00:00',
  },
  {
    id: '3', tokenNumber: 'T003', patientId: '3', patientName: 'Robert Brown',
    doctorId: '2', doctorName: 'Dr. Michael Chen', department: 'Neurology',
    date: '2024-06-19', time: '10:00', status: 'Called', priority: 'Urgent',
    createdAt: '2024-06-19T09:30:00',
  },
  {
    id: '4', tokenNumber: 'T004', patientId: '4', patientName: 'Maria Garcia',
    doctorId: '1', doctorName: 'Dr. Sarah Johnson', department: 'Cardiology',
    date: '2024-06-19', time: '10:00', status: 'Waiting', priority: 'Normal',
    createdAt: '2024-06-19T09:45:00',
  },
];

const MOCK_QUEUE: QueueItem[] = [
  { id: '1', tokenNumber: 'T001', patientName: 'John Doe', waitTime: 0, status: 'Serving', priority: 'Normal' },
  { id: '2', tokenNumber: 'T002', patientName: 'Jane Smith', waitTime: 15, status: 'Waiting', priority: 'Normal' },
  { id: '3', tokenNumber: 'T003', patientName: 'Robert Brown', waitTime: 5, status: 'Called', priority: 'Urgent' },
  { id: '4', tokenNumber: 'T004', patientName: 'Maria Garcia', waitTime: 30, status: 'Waiting', priority: 'Normal' },
];

let tokenCounter = 5;

export const useTokenStore = create<TokenState>((set, get) => ({
  tokens: MOCK_TOKENS,
  queue: MOCK_QUEUE,
  isLoading: false,
  error: null,

  fetchTokens: async () => {
    set({ isLoading: true });
    try {
      set({ tokens: MOCK_TOKENS, queue: MOCK_QUEUE });
    } finally {
      set({ isLoading: false });
    }
  },

  bookToken: async (data) => {
    set({ isLoading: true });
    try {
      const num = `T${String(tokenCounter++).padStart(3, '0')}`;
      const token: Token = {
        id: Date.now().toString(),
        tokenNumber: num,
        ...data,
        status: 'Waiting',
        createdAt: new Date().toISOString(),
      };
      const queueItem: QueueItem = {
        id: token.id,
        tokenNumber: num,
        patientName: data.patientName,
        waitTime: get().queue.length * 15,
        status: 'Waiting',
        priority: data.priority,
      };
      set((state) => ({
        tokens: [...state.tokens, token],
        queue: [...state.queue, queueItem],
      }));
      return token;
    } finally {
      set({ isLoading: false });
    }
  },

  cancelToken: async (id) => {
    set((state) => ({
      tokens: state.tokens.map((t) =>
        t.id === id ? { ...t, status: 'Cancelled' } : t
      ),
      queue: state.queue.filter((q) => q.id !== id),
    }));
  },

  updateStatus: async (id, status) => {
    set((state) => ({
      tokens: state.tokens.map((t) =>
        t.id === id ? { ...t, status } : t
      ),
    }));
  },
}));
