import {
  QueryClient,
  QueryClientProvider,
  QueryCache,
} from '@tanstack/react-query';
import { useToast } from './components/common/useToast';
import { useMemo } from 'react';

interface ApiError {
  response?: {
    status?: number;
    data?: {
      message?: string;
    };
  };
  message?: string;
}

export const QueryClientWrapper: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const toast = useToast();

  const queryClient = useMemo(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: (error) => {
            const apiError = error as ApiError;
            const message =
              apiError?.response?.data?.message ||
              apiError?.message ||
              'Failed to fetch data';
            toast.error('Query Error', message);
          },
        }),
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 2, // 2 minutes
            gcTime: 1000 * 60 * 15, // 15 minutes
            retry: (failureCount, error) => {
              const apiError = error as ApiError;
              // Don't retry on 4xx errors (bad requests, unauthorized, etc.)
              if (
                apiError?.response?.status &&
                apiError.response.status >= 400 &&
                apiError.response.status < 500
              ) {
                return false;
              }
              return failureCount < 3;
            },
            retryDelay: (attemptIndex) =>
              Math.min(1000 * 2 ** attemptIndex, 30_000),
            refetchOnWindowFocus: false,
            refetchOnReconnect: true,
            refetchOnMount: false,
          },

          mutations: {
            retry: 1,
            retryDelay: 1000,
            onError: (error) => {
              const apiError = error as ApiError;
              const message =
                apiError?.response?.data?.message ||
                apiError?.message ||
                'Something went wrong';
              toast.error('Mutation Error', message);
            },
          },
        },
      }),
    [toast]
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
