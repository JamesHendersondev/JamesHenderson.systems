import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const handleI18nRouting = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);

  const response = handleI18nRouting(request);
  response.headers.set('x-nonce', nonce);

  const isDev = process.env.NODE_ENV !== 'production';

  response.headers.set('X-Content-Type-Options', 'nosniff');
  if (!isDev) {
    response.headers.set('X-Frame-Options', 'DENY');
  }
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=()',
  );

  const cspDirectives = [
    "default-src 'self' https://*.pages.dev",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https: ${isDev ? "'unsafe-eval'" : ''}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data: https: https://*.pages.dev",
    "font-src 'self' data:",
    "connect-src 'self' https: https://*.pages.dev https://*.workers.dev http://127.0.0.1:8787 http://localhost:8787",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    !isDev ? "frame-ancestors 'none'" : '',
    'upgrade-insecure-requests',
  ].filter(Boolean);

  response.headers.set('Content-Security-Policy', cspDirectives.join('; '));

  return response;
}

export const config = {
  matcher: ['/((?!api|v1|_next|_vercel|images|fonts|icon|.*\\..*).*)'],
};
