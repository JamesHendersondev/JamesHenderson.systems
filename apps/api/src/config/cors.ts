export const ALLOWED_ORIGINS: readonly string[] = [
  'https://jamesarmstrong.dev',
  'https://www.jamesarmstrong.dev',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];

export const ALLOWED_ORIGIN_PATTERNS = [
  /^https:\/\/[a-z0-9-]+\.pages\.dev$/,
  /^http:\/\/localhost:[0-9]+$/,
  /^http:\/\/127\.0\.0\.1:[0-9]+$/,
];

export const isAllowedOrigin = (origin: string): boolean => {
  return ALLOWED_ORIGIN_PATTERNS.some((pattern) => pattern.test(origin));
};
