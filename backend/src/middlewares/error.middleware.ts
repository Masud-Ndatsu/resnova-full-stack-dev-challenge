import { Request, Response, NextFunction } from 'express';
import { AppError, ValidationError } from '../utils/errors';
import logger from '../utils/logger';

export interface ErrorResponse {
  success: boolean;
  message: string;
  statusCode: number;
}

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // Prevent multiple responses
  if (res.headersSent) {
    return;
  }

  const logContext = {
    path: req.path,
    method: req.method,
  };

  // Handle AppError instances (our custom errors)
  if (err instanceof AppError) {
    if (err.isLoggable && process.env.NODE_ENV !== 'test') {
      const logData: Record<string, unknown> = {
        ...logContext,
        statusCode: err.statusCode,
        isOperational: err.isOperational,
        ...(err instanceof ValidationError && {
          validationType: err.validationType,
          errorCount: err.errors?.length || 0,
        }),
      };

      // Don't log full stack trace for validation errors in production
      if (
        !(err instanceof ValidationError) ||
        process.env.NODE_ENV !== 'production'
      ) {
        logData.stack = err.stack;
      }

      logger.error(`${err.constructor.name}: ${err.message}`, logData);
    }

    const response: ErrorResponse = {
      success: false,
      message: err.message,
      statusCode: err.statusCode,
    };

    res.status(err.statusCode).json(response);
    return;
  }

  // Handle Prisma errors
  if (err.name === 'PrismaClientKnownRequestError') {
    const prismaError = err as unknown as { code: string; meta?: unknown };
    let message = 'Database error';
    let statusCode = 500;

    switch (prismaError.code) {
      case 'P2002':
        message = 'Prisma: Resource already exists';
        statusCode = 409;
        break;
      case 'P2025':
        message = 'Prisma: Resource not found';
        statusCode = 404;
        break;
      case 'P2003':
        message = 'Prisma: Invalid reference';
        statusCode = 400;
        break;
      case 'P2001':
        message = 'Record not found';
        statusCode = 404;
        break;
      case 'P2014':
        message = 'Invalid ID';
        statusCode = 400;
        break;
      default:
        message = 'Database operation failed';
        statusCode = 500;
    }

    logger.error('Prisma Database Error', {
      ...logContext,
      code: prismaError.code,
      meta: prismaError.meta,
      stack: err.stack,
    });

    const response: ErrorResponse = {
      success: false,
      message,
      statusCode,
    };

    res.status(statusCode).json(response);
    return;
  }

  // Handle other known error types
  if (err.name === 'CastError') {
    logger.warn('Cast Error', {
      ...logContext,
      error: err.message,
    });

    const response: ErrorResponse = {
      success: false,
      message: 'Invalid ID format',
      statusCode: 400,
    };

    res.status(400).json(response);
    return;
  }

  // Handle unhandled errors
  logger.error('Unhandled Error', {
    ...logContext,
    error: err.message,
    stack: err.stack,
    name: err.name,
  });

  const response: ErrorResponse = {
    success: false,
    message:
      process.env.NODE_ENV === 'production'
        ? 'Something went wrong'
        : err.message,
    statusCode: 500,
  };

  res.status(500).json(response);
};

export const notFoundHandler = (req: Request, res: Response): void => {
  const response: ErrorResponse = {
    success: false,
    message: `Route ${req.method} ${req.path} not found`,
    statusCode: 404,
  };

  res.status(404).json(response);
};
