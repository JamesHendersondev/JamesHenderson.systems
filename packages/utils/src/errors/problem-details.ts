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

const INTERNAL_ERROR_MESSAGE = 'An unexpected error occurred. Please try again later.';

const getDetail = (error: unknown, isDev: boolean): string => {
  if (!isDev) return INTERNAL_ERROR_MESSAGE;
  return error instanceof Error ? error.message : String(error);
};

export const toProblemDetails = (error: unknown, instanceUrl?: string): ProblemDetails => {
  const isDev = process.env.NODE_ENV !== 'production';
  const base = {
    timestamp: new Date().toISOString(),
    ...(instanceUrl ? { instance: instanceUrl } : {}),
  };

  if (error instanceof AppError) {
    const { statusCode, code, message, details, stack } = error;

    return {
      ...base,
      type: `https://api.james.systems/errors/${code.toLowerCase().replace(/_/g, '-')}`,
      title: code,
      status: statusCode,
      detail: message,
      code,
      ...(details !== undefined ? { errors: details } : {}),
      ...(isDev && stack ? { stack } : {}),
    };
  }

  const isNodeError = error instanceof Error;

  return {
    ...base,
    type: 'https://api.james.systems/errors/internal-server-error',
    title: 'Internal Server Error',
    status: 500,
    detail: getDetail(error, isDev),
    code: 'INTERNAL_SERVER_ERROR',
    ...(isDev && isNodeError && error.stack ? { stack: error.stack } : {}),
  };
};
