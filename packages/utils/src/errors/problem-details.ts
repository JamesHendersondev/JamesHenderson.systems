import { AppError } from './app-error.js';

interface ProblemDetails {
  type: string;
  title: string;
  status: number;
  detail: string;
  instance?: string;
  code: string;
  timestamp: string;
  errors?: unknown;
  stack?: string;
}

export const toProblemDetails = (error: unknown, instanceUrl?: string): ProblemDetails => {
  const isDev = process.env.NODE_ENV !== 'production';

  if (error instanceof AppError) {
    const { statusCode, code, message, details, stack } = error;

    return {
      type: `https://api.james.systems/errors/${code.toLowerCase().replace(/_/g, '-')}`,
      title: code,
      status: statusCode,
      detail: message,
      ...(instanceUrl ? { instance: instanceUrl } : {}),
      code,
      timestamp: new Date().toISOString(),
      ...(details !== undefined ? { errors: details } : {}),
      ...(isDev && stack ? { stack } : {}),
    };
  }

  if (error instanceof Error) {
    return {
      type: 'https://api.james.systems/errors/internal-server-error',
      title: 'Internal Server Error',
      status: 500,
      detail: isDev ? error.message : 'An unexpected error occurred. Please try again later.',
      ...(instanceUrl ? { instance: instanceUrl } : {}),
      code: 'INTERNAL_SERVER_ERROR',
      timestamp: new Date().toISOString(),
      ...(isDev && error.stack ? { stack: error.stack } : {}),
    };
  }

  return {
    type: 'https://api.james.systems/errors/internal-server-error',
    title: 'Internal Server Error',
    status: 500,
    detail: isDev ? String(error) : 'An unexpected error occurred. Please try again later.',
    ...(instanceUrl ? { instance: instanceUrl } : {}),
    code: 'INTERNAL_SERVER_ERROR',
    timestamp: new Date().toISOString(),
  };
};
