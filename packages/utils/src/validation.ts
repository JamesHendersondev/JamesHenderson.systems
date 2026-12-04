import type { ZodSchema } from 'zod';
import { ValidationError } from './errors/app-error';
import { toProblemDetails } from './errors/problem-details';

export interface ParseSuccess<T> {
  success: true;
  data: T;
}

export interface ParseFailure {
  success: false;
  problem: ReturnType<typeof toProblemDetails>;
}

export type ParseResult<T> = ParseSuccess<T> | ParseFailure;

export const parseOrProblem = <T>(
  schema: ZodSchema<T>,
  data: unknown,
  instanceUrl?: string,
): ParseResult<T> => {
  const result = schema.safeParse(data);

  if (!result.success) {
    const error = new ValidationError(
      'Boundary validation failed.',
      JSON.stringify(result.error.flatten().fieldErrors),
    );

    return {
      success: false,
      problem: toProblemDetails(error, instanceUrl),
    };
  }

  return {
    success: true,
    data: result.data,
  };
};
