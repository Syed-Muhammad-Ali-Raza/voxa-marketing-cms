import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';
import { api } from '../lib/api';

interface AuthState {
  token: string | null;
  user: User | null;
  setAuth: (token: string, user: User) => void;
  logout: () => void;
  fetchMe: () => Promise<User>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,

      setAuth: (token, user) => set({ token, user }),

      logout: () => set({ token: null, user: null }),

      fetchMe: async () => {
        const { data } = await api.get<User>('/auth/me');
        set({ user: data });
        return data;
      },
    }),
    { name: 'voxa-auth' },
  ),
);