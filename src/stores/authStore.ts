import type { AdminUser, ApiError } from '../types';
import { apiClient, API_BASE_URL } from '../services/api';
import { createStore } from './setup';

interface AuthState {
  user: AdminUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  /** Backend that issued the tokens; a session never follows you to another one. */
  apiBaseUrl: string | null;
}

interface AuthActions {
  setAuth: (data: {
    user: AdminUser;
    accessToken: string;
    refreshToken?: string | null;
  }) => void;
  clearAuth: () => void;
}

type AuthStore = AuthState & AuthActions & { reset: () => void };

export const useAuthStore = createStore<AuthState>({
  name: 'admin-auth',
  initialState: {
    user: null,
    accessToken: null,
    refreshToken: null,
    apiBaseUrl: null,
  },
  actions: (set) => ({
    setAuth: ({ user, accessToken, refreshToken }: Parameters<AuthActions['setAuth']>[0]) => {
      apiClient.setAuthToken(accessToken);
      set({
        user,
        accessToken,
        refreshToken: refreshToken ?? null,
        apiBaseUrl: API_BASE_URL,
      });
    },
    clearAuth: () => {
      apiClient.clearAuthToken();
      set({ user: null, accessToken: null, refreshToken: null, apiBaseUrl: null });
    },
  }),
  persist: true,
  persistFields: ['user', 'accessToken', 'refreshToken', 'apiBaseUrl'],
}) as unknown as {
  (): AuthStore;
  <U>(selector: (state: AuthStore) => U): U;
  getState: () => AuthStore;
};

/** True when a stored session belongs to an admin on this backend. */
export const isAdminSession = (s: AuthState) =>
  !!s.accessToken && s.user?.role === 'ADMIN' && s.apiBaseUrl === API_BASE_URL;

// localStorage rehydrates synchronously, so the stored token is ready here.
{
  const s = useAuthStore.getState();
  if (s.accessToken && !isAdminSession(s)) {
    s.clearAuth();
  } else if (s.accessToken) {
    apiClient.setAuthToken(s.accessToken);
  }
}

// Refresh with native fetch so a failing refresh can't recurse through apiClient.
apiClient.setTokenRefreshHandler({
  shouldRefresh: (error: ApiError) =>
    error.statusCode === 401 && !!useAuthStore.getState().refreshToken,
  refreshToken: async () => {
    const { refreshToken, user } = useAuthStore.getState();
    const resp = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
      signal: AbortSignal.timeout(30_000),
    });
    if (!resp.ok) {
      throw { message: 'Your session has expired', statusCode: 401 } as ApiError;
    }
    const data = await resp.json();
    useAuthStore.getState().setAuth({
      user: user as AdminUser,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken ?? refreshToken,
    });
    return data.accessToken as string;
  },
  onRefreshFailed: () => useAuthStore.getState().clearAuth(),
});
