const ALLOWED_ORIGIN_PATTERNS: readonly RegExp[] = [
  /^https:\/\/[a-z0-9-]+\.jameshenderson\.workers\.dev$/,
  /^https:\/\/(www\.)?james\.systems$/,
  /^https:\/\/(www\.)?jameshenderson\.dev$/,
  /^https:\/\/(v1\.|www\.)?jameshendersondev\.com$/,
  /^http:\/\/localhost:[0-9]+$/,
  /^http:\/\/127\.0\.0\.1:[0-9]+$/,
];

export const isAllowedOrigin = (origin: string): boolean => {
  if (!origin) return false;
  return ALLOWED_ORIGIN_PATTERNS.some((pattern) => pattern.test(origin));
};
