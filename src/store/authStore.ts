import { create } from 'zustand';

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  provider: 'google' | 'guest';
}

interface AuthStore {
  user: User | null;
  setUser: (user: User | null) => void;
  signOut: () => void;
  continueAsGuest: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,

  setUser: (user) => set({ user }),

  signOut: () => set({ user: null }),

  continueAsGuest: () =>
    set({
      user: {
        uid: 'guest',
        email: null,
        displayName: 'Guest',
        photoURL: null,
        provider: 'guest',
      },
    }),
}));
