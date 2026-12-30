import { describe, expect, it } from 'vitest';
import { isAllowedOrigin } from './cors';

describe('isAllowedOrigin', () => {
  it('permits expected deployment, custom domain, and localhost origins', () => {
    expect(isAllowedOrigin('https://web.jameshenderson.workers.dev')).toBe(true);
    expect(isAllowedOrigin('https://james.systems')).toBe(true);
    expect(isAllowedOrigin('https://www.jameshenderson.dev')).toBe(true);
    expect(isAllowedOrigin('https://v1.jameshendersondev.com')).toBe(true);
    expect(isAllowedOrigin('https://jameshendersondev.com')).toBe(true);
    expect(isAllowedOrigin('http://localhost:3000')).toBe(true);
    expect(isAllowedOrigin('http://127.0.0.1:8787')).toBe(true);
  });

  it('rejects empty, insecure, and unauthorized external origins', () => {
    expect(isAllowedOrigin('')).toBe(false);
    expect(isAllowedOrigin('https://evil.example.com')).toBe(false);
    expect(isAllowedOrigin('http://james.systems')).toBe(false);
    expect(isAllowedOrigin('https://web.jameshenderson.workers.dev.evil.com')).toBe(false);
    expect(isAllowedOrigin('https://v1.jameshendersondev.com.evil.com')).toBe(false);
  });
});
