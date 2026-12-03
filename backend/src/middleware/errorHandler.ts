import type { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { env } from '../config/env.js';
import { ApiError, type ValidationIssue } from '../utils/ApiError.js';

interface ErrorResponseBody {
  success: false;
  message: string;
  errors?: ValidationIssue[];
}

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ApiError) {
    const body: ErrorResponseBody = {
      success: false,
      message: err.message,
      ...(err.errors && err.errors.length > 0 ? { errors: err.errors } : {}),
    };
    res.status(err.statusCode).json(body);
    return;
  }

  if (err instanceof ZodError) {
    const errors: ValidationIssue[] = err.issues.map((issue) => ({
      field: issue.path.join('.') || 'body',
      message: issue.message,
    }));
    const body: ErrorResponseBody = {
      success: false,
      message: 'Validation failed',
      errors,
    };
    res.status(400).json(body);
    return;
  }

  if (err instanceof SyntaxError && 'status' in err) {
    const body: ErrorResponseBody = {
      success: false,
      message: 'Invalid JSON payload',
    };
    res.status(400).json(body);
    return;
  }

  const message =
    env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err instanceof Error
        ? err.message
        : 'Internal server error';

  if (env.NODE_ENV !== 'test') {
    console.error('[Unhandled Error]', err);
  }

  const body: ErrorResponseBody = {
    success: false,
    message,
  };
  res.status(500).json(body);
};
