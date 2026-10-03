/** biome-ignore-all lint/suspicious/noConsole: Required for Vitest log capture */
import pino, { type LoggerOptions } from "pino";

const isNode = typeof process !== "undefined" && !!process.versions?.node;

const isTest =
  isNode &&
  (process.env.NODE_ENV === "test" ||
    !!process.env.VITEST ||
    "vitest" in globalThis);

const isDev = isNode && process.env.NODE_ENV === "development";

const testStream = {
  write: (msg: string) => {
    // oxlint-disable-next-line eslint/no-console
    console.log(msg.trim());
  },
};

const getOptions = (): LoggerOptions => {
  if (isTest) {
    return {
      level: "debug",
    };
  }

  if (isDev) {
    return {
      level: process.env.LOG_LEVEL || "info",
      transport: {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:HH:MM:ss",
          ignore: "pid,hostname",
        },
      },
    };
  }

  return {
    level: process.env.LOG_LEVEL || "info",
  };
};

export const logger = isTest
  ? pino(getOptions(), testStream)
  : pino(getOptions());
