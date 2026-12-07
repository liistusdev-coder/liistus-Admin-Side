import {
  QueryClient,
  QueryClientProvider,
  QueryCache,
} from '@tanstack/react-query';
import { useToast } from './components/common/useToast';
import { useState } from 'react';

interface ApiError {
  statusCode?: number;
  message?: string | string[];
}

const errorMessage = (error: unknown, fallback: string) => {
  const message = (error as ApiError)?.message;
  return Array.isArray(message) ? message.join(', ') : message || fallback;
};

export const QueryClientWrapper: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const toast = useToast();
  // Created once: replacing the client would drop the whole query cache.
  // `toast` is stable (memoised in ToastProvider), so capturing it is safe.

  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: (error) => {
            toast.error('Query Error', errorMessage(error, 'Failed to fetch data'));
          },
        }),
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 2, // 2 minutes
            gcTime: 1000 * 60 * 15, // 15 minutes
            retry: (failureCount, error) => {
              const status = (error as ApiError)?.statusCode;
              // Don't retry on 4xx errors (bad requests, unauthorized, etc.)
              if (status && status >= 400 && status < 500) {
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
              toast.error('Mutation Error', errorMessage(error, 'Something went wrong'));
            },
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
