import { UserDetailResponse } from '@/features/user/types';
import Cookies from 'js-cookie';
import { create } from 'zustand';

interface AuthState {
  user: UserDetailResponse | null;
  isAuthenticated: boolean;
  setUser: (user: UserDetailResponse | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  logout: () => {
    Cookies.remove('auth_token'); // Tiện tay xóa luôn cookie ở đây
    set({ user: null, isAuthenticated: false });
  },
}));