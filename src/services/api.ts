import type {
  RequestInterceptor,
  ResponseInterceptor,
  TokenRefreshHandler,
  ApiError,
} from '../types';

/**
 * Backend URL, set per mode in `.env.development` / `.env.production`.
 * To point your dev server somewhere else, put VITE_API_BASE_URL in
 * `.env.development.local` (gitignored) instead of editing this file.
 */
export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error(
    'VITE_API_BASE_URL is not set. Add it to .env.development or .env.production.'
  );
}

/** Statuses the client uses for requests that never got a server response. */
export const NETWORK_ERROR_STATUS = 0;
export const TIMEOUT_STATUS = 408;

class ApiClient {
  private baseUrl: string;
  private defaultHeaders: HeadersInit;

  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];

  private tokenRefreshHandler?: TokenRefreshHandler;

  /** In-flight refresh shared by every request that hit a 401 meanwhile. */
  private refreshPromise: Promise<string> | null = null;

  // Long enough to ride out a cold start on the hosted backend (~10-15s).
  private defaultTimeout = 30_000;

  constructor(baseURL: string) {
    this.baseUrl = baseURL;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    };
  }

  setAuthToken(token: string) {
    this.defaultHeaders = {
      ...this.defaultHeaders,
      Authorization: `Bearer ${token}`,
    };
  }

  clearAuthToken() {
    // Remove Authorization header in a type-safe way supporting different HeadersInit shapes
    if (this.defaultHeaders instanceof Headers) {
      this.defaultHeaders.delete('Authorization');
    } else if (Array.isArray(this.defaultHeaders)) {
      this.defaultHeaders = (this.defaultHeaders as [string, string][])?.filter(
        ([k]) => k.toLowerCase() !== 'authorization'
      );
    } else {
      this.defaultHeaders = Object.fromEntries(
        Object.entries(this.defaultHeaders || {}).filter(
          ([k]) => k.toLowerCase() !== 'authorization'
        )
      );
    }
  }

  setHeader(key: string, value: string) {
    this.defaultHeaders = {
      ...this.defaultHeaders,
      [key]: value,
    };
  }

  setTimeout(timeout: number) {
    this.defaultTimeout = timeout;
  }

  addRequestInterceptor(interceptor: RequestInterceptor) {
    this.requestInterceptors.push(interceptor);
  }

  addResponseInterceptor(interceptor: ResponseInterceptor) {
    this.responseInterceptors.push(interceptor);
  }

  setTokenRefreshHandler(handler: TokenRefreshHandler) {
    this.tokenRefreshHandler = handler;
  }

  private async executeRequestInterceptors(
    config: RequestInit,
    url: string
  ): Promise<RequestInit> {
    let modifiedConfig = config;
    for (const interceptor of this.requestInterceptors) {
      if (interceptor.onRequest) {
        try {
          modifiedConfig = await interceptor.onRequest(modifiedConfig, url);
        } catch (error) {
          if (interceptor.onError) {
            await interceptor.onError(error as Error);
          }
          throw error;
        }
      }
    }
    return modifiedConfig;
  }

  private async executeResponseInterceptors<T>(
    data: T,
    response: Response
  ): Promise<T> {
    let modifiedData = data;
    for (const interceptor of this.responseInterceptors) {
      if (interceptor.onResponse) {
        modifiedData = await interceptor.onResponse(modifiedData, response);
      }
    }
    return modifiedData;
  }

  private async executeErrorInterceptors(error: ApiError): Promise<void> {
    for (const interceptor of this.responseInterceptors) {
      if (interceptor.onError) {
        await interceptor.onError(error);
      }
    }
  }

  private isApiError(error: unknown): error is ApiError {
    return (
      typeof error === 'object' &&
      error !== null &&
      'statusCode' in error &&
      'message' in error
    );
  }

  /** Auth endpoints answer 401 for bad credentials; refreshing can't help. */
  private canRefreshFor(endpoint: string, error: ApiError): boolean {
    return (
      !!this.tokenRefreshHandler &&
      !endpoint.startsWith('/auth/') &&
      this.tokenRefreshHandler.shouldRefresh(error)
    );
  }

  /**
   * Refreshes the access token once, however many requests are waiting on it.
   * Every waiter gets the same outcome, so a failed refresh rejects them all
   * instead of leaving queued requests hanging.
   */
  private refreshAccessToken(): Promise<string> {
    if (!this.refreshPromise) {
      const handler = this.tokenRefreshHandler!;
      this.refreshPromise = (async () => {
        try {
          const token = await handler.refreshToken();
          this.setAuthToken(token);
          return token;
        } catch (error) {
          handler.onRefreshFailed?.();
          throw error;
        } finally {
          this.refreshPromise = null;
        }
      })();
    }
    return this.refreshPromise;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    timeout?: number,
    /** True on the single retry after a token refresh; never refresh twice. */
    isRetryAfterRefresh = false
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    // Headers are rebuilt on every attempt so a retry picks up a refreshed
    // token. FormData bodies need the browser to set their own Content-Type.
    const headers: Record<string, string> = {
      ...(this.defaultHeaders as Record<string, string>),
      ...((options.headers as Record<string, string>) || {}),
    };
    if (options.body instanceof FormData) {
      delete headers['Content-Type'];
    }

    let config: RequestInit = { ...options, headers };

    config = await this.executeRequestInterceptors(config, url);

    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      timeout ?? this.defaultTimeout
    );
    config.signal = controller.signal;

    try {
      const response = await fetch(url, config);
      clearTimeout(timeoutId);

      if (response.ok) {
        // 204 No Content (e.g. DELETE /bookings/:id) has no body.
        if (response.status === 204) {
          return undefined as unknown as T;
        }
        const text = await response.text();
        if (!text) {
          return undefined as unknown as T;
        }
        try {
          return JSON.parse(text) as T;
        } catch {
          return text as unknown as T;
        }
      }

      const contentType = response.headers.get('Content-Type');
      const isJson = contentType?.includes('application/json');

      let data;
      if (isJson) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        const apiError: ApiError = {
          message: isJson ? data.message || 'API Error' : data,
          statusCode: response.status,
          data,
        };

        await this.executeErrorInterceptors(apiError);
        throw apiError;
      }

      const processedData = await this.executeResponseInterceptors<T>(
        data,
        response
      );
      return processedData;
    } catch (error) {
      clearTimeout(timeoutId);
      if ((error as Error).name === 'AbortError') {
        const timeoutError: ApiError = {
          message: 'The server took too long to respond. Please try again.',
          statusCode: TIMEOUT_STATUS,
        };
        await this.executeErrorInterceptors(timeoutError);
        throw timeoutError;
      }

      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        const networkError: ApiError = {
          message: 'Network error occurred',
          statusCode: NETWORK_ERROR_STATUS,
          data: null,
        };
        await this.executeErrorInterceptors(networkError);
        throw networkError;
      }

      if (
        this.isApiError(error) &&
        !isRetryAfterRefresh &&
        this.canRefreshFor(endpoint, error)
      ) {
        await this.refreshAccessToken();
        return this.request<T>(endpoint, options, timeout, true);
      }

      throw error;
    }
  }

  async get<T>(
    endpoint: string,
    timeout?: number,
    params?: Record<string, unknown>
  ): Promise<T> {
    let url = endpoint;
    if (params) {
      const queryString = new URLSearchParams(
        Object.entries(params)
          .filter(([, value]) => value !== undefined && value !== null)
          .map(([key, value]) => [key, String(value)])
      ).toString();

      if (queryString) {
        url += `?${queryString}`;
      }
    }
    return this.request<T>(url, { method: 'GET' }, timeout);
  }

  async post<T>(
    endpoint: string,
    body?: unknown,
    timeout?: number
  ): Promise<T> {
    return this.request<T>(
      endpoint,
      {
        method: 'POST',
        body: body ? JSON.stringify(body) : undefined,
      },
      timeout
    );
  }

  async put<T>(endpoint: string, body?: unknown, timeout?: number): Promise<T> {
    return this.request<T>(
      endpoint,
      {
        method: 'PUT',
        body: body ? JSON.stringify(body) : undefined,
      },
      timeout
    );
  }

  async patch<T>(
    endpoint: string,
    body?: unknown,
    timeout?: number
  ): Promise<T> {
    return this.request<T>(
      endpoint,
      {
        method: 'PATCH',
        body: body ? JSON.stringify(body) : undefined,
      },
      timeout
    );
  }

  async delete<T>(endpoint: string, timeout?: number): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' }, timeout);
  }

  async uploadFile<T>(
    endpoint: string,
    file: File | File[],
    additionalData?: Record<string, unknown>
  ): Promise<T> {
    const formData = new FormData();

    if (Array.isArray(file)) {
      file.forEach((f, index) => {
        formData.append(`file_${index}`, f);
      });
    } else {
      formData.append('file', file);
    }

    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, String(value));
      });
    }

    return this.request<T>(endpoint, { method: 'POST', body: formData });
  }

  /**
   * Uploads several files under the same field name (e.g. `images`).
   * Uploads take longer than JSON requests, so they get their own timeout.
   */
  async uploadFiles<T>(
    endpoint: string,
    files: File[],
    fieldName = 'files',
    additionalData?: Record<string, unknown>,
    timeout = 60_000
  ): Promise<T> {
    const formData = new FormData();

    files.forEach((file) => formData.append(fieldName, file));

    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, String(value));
      });
    }

    return this.request<T>(
      endpoint,
      { method: 'POST', body: formData },
      timeout
    );
  }

  async downloadFile(endpoint: string, filename?: string): Promise<void> {
    const url = `${this.baseUrl}${endpoint}`;

    try {
      const response = await fetch(url, {
        headers: this.defaultHeaders,
      });

      if (!response.ok) {
        throw new Error(`Download failed: ${response.statusText}`);
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename || 'download';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('Download error:', error);
      throw error;
    }
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

export default ApiClient;
