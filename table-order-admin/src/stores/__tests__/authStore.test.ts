import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useAuthStore } from '../authStore';

// Mock authApi
vi.mock('@/services/authApi', () => ({
  authApi: {
    login: vi.fn(),
    logout: vi.fn(),
  },
}));

describe('authStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useAuthStore.setState({
      token: null,
      admin: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });
  });

  it('초기 상태가 올바르다', () => {
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.token).toBeNull();
    expect(state.admin).toBeNull();
    expect(state.isLoading).toBe(false);
    expect(state.error).toBeNull();
  });

  it('login 성공 시 토큰과 관리자 정보를 저장한다', async () => {
    const { authApi } = await import('@/services/authApi');
    vi.mocked(authApi.login).mockResolvedValue({
      success: true,
      data: {
        token: 'test-token',
        adminId: 1,
        username: 'admin',
        storeId: 1,
        storeName: '테스트 매장',
      },
      error: null,
    });

    await useAuthStore.getState().login({
      storeCode: 'STORE001',
      username: 'admin',
      password: 'password',
    });

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(true);
    expect(state.token).toBe('test-token');
    expect(state.admin?.username).toBe('admin');
    expect(localStorage.getItem('admin_token')).toBe('test-token');
  });

  it('login 실패 시 에러를 설정한다', async () => {
    const { authApi } = await import('@/services/authApi');
    vi.mocked(authApi.login).mockResolvedValue({
      success: false,
      data: null,
      error: { code: 'INVALID_CREDENTIALS', message: '인증 실패' },
    });

    await useAuthStore.getState().login({
      storeCode: 'STORE001',
      username: 'wrong',
      password: 'wrong',
    });

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.error).toBe('인증 실패');
  });

  it('logout 시 상태를 초기화한다', async () => {
    const { authApi } = await import('@/services/authApi');
    vi.mocked(authApi.logout).mockResolvedValue({ success: true, data: null, error: null });

    useAuthStore.setState({
      token: 'test-token',
      admin: { token: 'test-token', adminId: 1, username: 'admin', storeId: 1, storeName: '매장' },
      isAuthenticated: true,
    });

    await useAuthStore.getState().logout();

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.token).toBeNull();
    expect(localStorage.getItem('admin_token')).toBeNull();
  });

  it('clearError가 에러를 초기화한다', () => {
    useAuthStore.setState({ error: 'some error' });
    useAuthStore.getState().clearError();
    expect(useAuthStore.getState().error).toBeNull();
  });
});
