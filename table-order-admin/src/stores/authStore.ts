import { create } from 'zustand';
import { authApi } from '@/services/authApi';
import type { AdminAuth, LoginRequest } from '@/types';

interface AuthState {
  token: string | null;
  admin: AdminAuth | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (request: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: localStorage.getItem('admin_token'),
  admin: JSON.parse(localStorage.getItem('admin_info') || 'null') as AdminAuth | null,
  isAuthenticated: !!localStorage.getItem('admin_token'),
  isLoading: false,
  error: null,

  login: async (request: LoginRequest) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authApi.login(request);
      if (response.success && response.data) {
        localStorage.setItem('admin_token', response.data.token);
        localStorage.setItem('admin_info', JSON.stringify(response.data));
        set({
          token: response.data.token,
          admin: response.data,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({
          error: response.error?.message || 'login.error',
          isLoading: false,
        });
      }
    } catch {
      set({
        error: 'login.error',
        isLoading: false,
      });
    }
  },

  logout: async () => {
    try {
      await authApi.logout();
    } catch {
      // 로그아웃 API 실패해도 로컬 정리
    }
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_info');
    set({
      token: null,
      admin: null,
      isAuthenticated: false,
      error: null,
    });
  },

  checkAuth: () => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      set({ isAuthenticated: false, token: null, admin: null });
      return;
    }
    // JWT 만료 확인 (간단한 디코딩)
    try {
      const payload = JSON.parse(atob(token.split('.')[1] || '{}'));
      const exp = payload.exp as number | undefined;
      if (exp && Date.now() >= exp * 1000) {
        get().logout();
      }
    } catch {
      // Mock 토큰은 디코딩 실패할 수 있음 — 유지
    }
  },

  clearError: () => set({ error: null }),
}));
