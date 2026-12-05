import os from 'node:os';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const lanIPv4s = (): string[] => {
  const ips: string[] = [];
  const nets = os.networkInterfaces();

  for (const name of Object.keys(nets)) {
    for (const net of nets[name] ?? []) {
      if (net.family === 'IPv4' && !net.internal && !net.address.startsWith('169.254.')) {
        ips.push(net.address);
      }
    }
  }

  return ips;
};

const nextConfig: NextConfig = {
  transpilePackages: ['@acme/contracts', '@acme/utils'],
  reactCompiler: true,
  experimental: {
    useTypeScriptCli: true,
    optimizePackageImports: ['lucide-react'],
    turbopackFileSystemCacheForDev: true,
    turbopackFileSystemCacheForBuild: true,
  },
  allowedDevOrigins: process.env.NODE_ENV !== 'production' ? lanIPv4s() : [],
  async rewrites() {
    return [
      {
        source: '/v1/:path*',
        destination:
          process.env.NODE_ENV === 'production'
            ? 'https://james-systems-api.jameshenderson.workers.dev/v1/:path*'
            : 'http://127.0.0.1:8787/v1/:path*',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=()',
          },
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'self' https://*.pages.dev; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data: https:; font-src 'self' data:; connect-src 'self' https: https://*.pages.dev http://127.0.0.1:8787 http://localhost:8787; object-src 'none'; base-uri 'self'; form-action 'self';",
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
