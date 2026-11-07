import os from 'node:os';
import type { NextConfig } from 'next';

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
  transpilePackages: ['@acme/ui', '@acme/contracts', '@acme/utils'],
  reactCompiler: true,
  typedRoutes: true,
  experimental: {
    useTypeScriptCli: true,
    optimizePackageImports: ['lucide-react'],
    turbopackFileSystemCacheForDev: true,
    turbopackFileSystemCacheForBuild: true,
  },
  allowedDevOrigins: process.env.NODE_ENV !== 'production' ? lanIPv4s() : [],
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
