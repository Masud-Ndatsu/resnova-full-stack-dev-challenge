import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { ErrorResponse } from '@utils/response';
import { ValidationErrorDetail } from '@utils/errors';

interface ValidationOptions {
  body?: Joi.ObjectSchema;
  params?: Joi.ObjectSchema;
  query?: Joi.ObjectSchema;
}

export const validate = (options: ValidationOptions) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const validationErrors: ValidationErrorDetail[] = [];

    // Validate request body
    if (options.body) {
      const { error } = options.body.validate(req.body);
      if (error) {
        error.details.forEach((detail) => {
          validationErrors.push({
            field: detail.path.join('.'),
            message: detail.message,
            code: detail.type,
            received: detail.context?.value,
            expected: detail.context?.limit?.toString(),
            path: `body.${detail.path.join('.')}`,
          });
        });
      }
    }

    // Validate request params
    if (options.params) {
      const { error } = options.params.validate(req.params);
      if (error) {
        error.details.forEach((detail) => {
          validationErrors.push({
            field: detail.path.join('.'),
            message: detail.message,
            code: detail.type,
            received: detail.context?.value,
            expected: detail.context?.limit?.toString(),
            path: `params.${detail.path.join('.')}`,
          });
        });
      }
    }

    // Validate request query
    if (options.query) {
      const { error, value } = options.query.validate(req.query);
      if (error) {
        error.details.forEach((detail) => {
          validationErrors.push({
            field: detail.path.join('.'),
            message: detail.message,
            code: detail.type,
            received: detail.context?.value,
            expected: detail.context?.limit?.toString(),
            path: `query.${detail.path.join('.')}`,
          });
        });
      } else {
        // Store validated query values in a custom property instead of overwriting req.query
        (req as any).validatedQuery = value;
      }
    }

    if (validationErrors.length > 0) {
      return ErrorResponse(res, 400, validationErrors[0].message);
    }

    next();
  };
};

// Convenience functions for common validations
export const validateBody = (schema: Joi.ObjectSchema) => {
  return validate({ body: schema });
};

export const validateParams = (schema: Joi.ObjectSchema) => {
  return validate({ params: schema });
};

export const validateQuery = (schema: Joi.ObjectSchema) => {
  return validate({ query: schema });
};
