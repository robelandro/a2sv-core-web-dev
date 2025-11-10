export interface ErrorResponse {
  error?: string;
  message: string;
}

export type ActionResponse<T> =
  | { success: true; statusCode?: number; data: T }
  | { success: false; statusCode?: number; data: ErrorResponse };
