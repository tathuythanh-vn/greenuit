export interface BaseResponse<T = unknown> {
  success: boolean;
  statusCode: number;
  message: string;
  timestamp: string;
  data?: T;
}
