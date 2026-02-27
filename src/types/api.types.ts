export interface ApiError {
  message: string;
  statusCode: number;
  data?: unknown;
}

export interface RequestInterceptor {
  onRequest?: (
    config: RequestInit,
    url: string
  ) => RequestInit | Promise<RequestInit>;
  onError?: (error: Error) => void | Promise<void>;
}

export interface ResponseInterceptor {
  onResponse?: <T>(data: T, response: Response) => T | Promise<T>;
  onError?: (error: ApiError) => void | Promise<void>;
}

export interface TokenRefreshHandler {
  shouldRefresh: (error: ApiError) => boolean;
  refreshToken: () => Promise<string>;
  onRefreshFailed?: () => void;
}
