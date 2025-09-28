import { Response } from 'express';

export interface ApiResponse<T = Record<string, unknown>> {
  success: boolean;
  data?: T;
  message?: string;
  statusCode?: number;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
  };
}

export const SuccessResponse = <T>(
  res: Response,
  data?: T,
  message?: string,
  statusCode: number = 200,
  meta?: ApiResponse<T>['meta']
): void => {
  const response: ApiResponse<T> = {
    success: true,
    statusCode,
    data,
    message,
    meta,
  };

  res.status(statusCode).json(response);
};

export const ErrorResponse = (
  res: Response,
  statusCode: number = 500,
  message?: string
): void => {
  const response: ApiResponse = {
    success: false,
    message,
    statusCode,
  };

  res.status(statusCode).json(response);
};
