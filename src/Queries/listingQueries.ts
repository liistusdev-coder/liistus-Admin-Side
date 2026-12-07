import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import type { ApiError, BackendListingStatus, Listing, ListingsResponse } from '../types';

export const listingKeys = {
  all: ['admin-listings'] as const,
  list: (params: ListingsParams) => [...listingKeys.all, 'list', params] as const,
  detail: (id: string) => [...listingKeys.all, 'detail', id] as const,
};

export type ListingsParams = {
  page: number;
  limit: number;
  search?: string;
  status?: BackendListingStatus;
};

export const useAdminListings = (params: ListingsParams) =>
  useQuery<ListingsResponse, ApiError>({
    queryKey: listingKeys.list(params),
    queryFn: () =>
      apiClient.get<ListingsResponse>('/listings', undefined, {
        ...params,
        search: params.search || undefined,
      }),
    placeholderData: keepPreviousData,
    refetchOnMount: 'always',
  });

export const useAdminListing = (id: string | undefined) =>
  useQuery<Listing, ApiError>({
    queryKey: listingKeys.detail(id ?? ''),
    queryFn: () => apiClient.get<Listing>(`/listings/${id}`),
    enabled: !!id,
    refetchOnMount: 'always',
  });

export const useUpdateListingStatus = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation<Listing, ApiError, { status: BackendListingStatus; reason?: string }>({
    mutationFn: (body) => apiClient.patch<Listing>(`/listings/${id}/status`, body),
    // A status change is not idempotent from the user's view; don't auto-retry.
    retry: false,
    onSuccess: (updated) => {
      queryClient.setQueryData<Listing>(listingKeys.detail(id), (old) =>
        old ? { ...old, ...updated } : updated
      );
      queryClient.invalidateQueries({ queryKey: listingKeys.all });
    },
  });
};
