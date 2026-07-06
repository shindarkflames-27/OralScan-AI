import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type AuthMethod = 'email' | 'phone';

interface AuthState {
  isAuthenticated: boolean;
  method: AuthMethod;
  email: string | null;
  phone: string | null;
  rememberMe: boolean;
  login: (data: { method: AuthMethod; email?: string; phone?: string; rememberMe?: boolean }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      method: 'email',
      email: null,
      phone: null,
      rememberMe: false,
      login: ({ method, email, phone, rememberMe }) =>
        set({
          isAuthenticated: true,
          method,
          email: email ?? null,
          phone: phone ?? null,
          rememberMe: rememberMe ?? false,
        }),
      logout: () =>
        set({
          isAuthenticated: false,
          email: null,
          phone: null,
        }),
    }),
    { name: 'oralscan-auth' },
  ),
);
