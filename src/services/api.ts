import type {
  RequestInterceptor,
  ResponseInterceptor,
  TokenRefreshHandler,
  ApiError,
} from '../types';

export const API_BASE_URL = 'api.example.com';

class ApiClient {
  private baseUrl: string;
  private defaultHeaders: HeadersInit;

  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];

  private tokenRefreshHandler?: TokenRefreshHandler;

  private isRefreshingToken = false;
  private pendingRequests: Array<() => void> = [];

  private defaultTimeout = 5000; // Default timeout of 5 seconds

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
    const headers = this.defaultHeaders as Record<string, string>;
    const { ...rest } = headers;
    this.defaultHeaders = rest;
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

  private async handleTokenRefresh<T>(
    error: ApiError,
    retryRequest: () => Promise<T>
  ): Promise<T> {
    if (
      !this.tokenRefreshHandler ||
      !this.tokenRefreshHandler.shouldRefresh(error)
    ) {
      throw error;
    }

    if (this.isRefreshingToken) {
      return new Promise<T>((resolve, reject) => {
        this.pendingRequests.push(async () => {
          try {
            const result = await retryRequest();
            resolve(result);
          } catch (err) {
            reject(err);
          }
        });
      });
    }

    this.isRefreshingToken = true;

    try {
      const newToken = await this.tokenRefreshHandler.refreshToken();
      this.setAuthToken(newToken);

      const result = await retryRequest();

      this.pendingRequests.forEach((callback) => callback());
      this.pendingRequests = [];

      return result;
    } catch (refreshError) {
      if (this.tokenRefreshHandler.onRefreshFailed) {
        this.tokenRefreshHandler.onRefreshFailed();
      }
      throw refreshError;
    } finally {
      this.isRefreshingToken = false;
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    timeout?: number
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    let config: RequestInit = {
      headers: {
        ...this.defaultHeaders,
        ...(options.headers || {}),
      },
      ...options,
    };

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
        return response.json() as Promise<T>;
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
          message: 'Request timed out',
          statusCode: 408,
        };
        await this.executeErrorInterceptors(timeoutError);
        throw timeoutError;
      }

      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        const networkError: ApiError = {
          message: 'Network error occurred',
          statusCode: 0,
          data: null,
        };
        await this.executeErrorInterceptors(networkError);
        throw networkError;
      }

      if (this.isApiError(error)) {
        return this.handleTokenRefresh(error, () =>
          this.request<T>(endpoint, options, timeout)
        );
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
          .filter(([value]) => value !== undefined && value !== null)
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

    const headers = { ...this.defaultHeaders } as Record<string, string>;
    delete headers['Content-Type'];

    return this.request<T>(endpoint, {
      method: 'POST',
      headers,
      body: formData,
    });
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
