export abstract class AppError extends Error {
  abstract statusCode: number;
  abstract isOperational: boolean;

  constructor(message: string, public isLoggable: boolean = true) {
    super(message);
    this.name = this.constructor.name;

    // Fix prototype chain for proper instanceof checks
    Object.setPrototypeOf(this, new.target.prototype);

    Error.captureStackTrace(this, this.constructor);
  }
}

export class NotFoundError extends AppError {
  statusCode = 404;
  isOperational = true;

  constructor(message: string = "Resource not found") {
    super(message);
  }
}

export class BadRequestError extends AppError {
  statusCode = 400;
  isOperational = true;

  constructor(message: string = "Bad request") {
    super(message);
  }
}

export class UnauthorizedError extends AppError {
  statusCode = 401;
  isOperational = true;

  constructor(message: string = "Unauthorized") {
    super(message);
  }
}

export class ForbiddenError extends AppError {
  statusCode = 403;
  isOperational = true;

  constructor(message: string = "Forbidden") {
    super(message);
  }
}

export class ConflictError extends AppError {
  statusCode = 409;
  isOperational = true;

  constructor(message: string = "Conflict") {
    super(message);
  }
}

export interface ValidationErrorDetail {
  field: string;
  message: string;
  code: string;
  received?: unknown;
  expected?: string;
  path: string;
}

export class ValidationError extends AppError {
  statusCode = 422;
  isOperational = true;

  constructor(
    message: string = "Validation failed",
    public errors?: ValidationErrorDetail[],
    public validationType: "body" | "query" | "params" = "body"
  ) {
    super(message);
    this.errors = errors;
  }
}

export class InternalServerError extends AppError {
  statusCode = 500;
  isOperational = false;

  constructor(message: string = "Internal server error") {
    super(message);
  }
}

export class DatabaseError extends AppError {
  statusCode = 500;
  isOperational = false;

  constructor(message: string = "Database error") {
    super(message);
  }
}
