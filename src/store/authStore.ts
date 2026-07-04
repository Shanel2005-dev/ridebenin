import { create } from 'zustand';

type Role = 'passenger' | 'driver';

interface AuthState {
  user: { id: string; name: string; role: Role } | null;
  isAuthenticated: boolean;
  login: (role: Role) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: { id: '1', name: 'Akossiwa Mensah', role: 'passenger' },
  isAuthenticated: true,
  login: (role) => set({ user: { id: '1', name: 'Akossiwa Mensah', role }, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
