import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import { useAuthStore } from '../stores/authStore';
import type { AdminUser, ApiError } from '../types';

type LoginResponse = {
  user: AdminUser;
  accessToken: string;
  refreshToken: string;
};

export const useAdminLogin = () =>
  useMutation<LoginResponse, ApiError, { email: string; password: string }>({
    mutationFn: async (credentials) => {
      const data = await apiClient.post<LoginResponse>('/auth/login', credentials);
      if (data.user.role !== 'ADMIN') {
        // Don't keep a non-admin session around in the admin app.
        apiClient
          .post('/auth/logout', { refreshToken: data.refreshToken })
          .catch(() => undefined);
        throw { message: 'This account does not have admin access', statusCode: 403 };
      }
      return data;
    },
    onSuccess: (data) => useAuthStore.getState().setAuth(data),
    // The login form shows the error itself.
    onError: () => undefined,
  });

export const logoutAdmin = () => {
  const { refreshToken, clearAuth } = useAuthStore.getState();
  if (refreshToken) {
    apiClient.post('/auth/logout', { refreshToken }).catch(() => undefined);
  }
  clearAuth();
};
