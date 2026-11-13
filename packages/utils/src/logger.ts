import pino, { type LoggerOptions } from 'pino';

const isNode = typeof process !== 'undefined' && Boolean(process.versions?.node);

const isTest =
  isNode &&
  (process.env.NODE_ENV === 'test' || Boolean(process.env.VITEST) || 'vitest' in globalThis);

const isDev = isNode && process.env.NODE_ENV === 'development';

const testStream = {
  write: (msg: string) => {
    // biome-ignore lint/suspicious/noConsole: Required for Vitest test capture
    console.log(msg.trim());
  },
};

const getOptions = (): LoggerOptions => {
  if (isTest) {
    return {
      level: 'debug',
    };
  }

  return {
    level: process.env.LOG_LEVEL || (isDev ? 'debug' : 'info'),
    formatters: {
      level: (label) => ({ level: label.toUpperCase() }),
    },
    base: {
      env: process.env.NODE_ENV,
      service: 'acme-systems',
    },
  };
};

export const logger = isTest ? pino(getOptions(), testStream) : pino(getOptions());
