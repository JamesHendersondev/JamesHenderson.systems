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
  experimental: {
    useTypeScriptCli: true,
  },
  allowedDevOrigins: process.env.NODE_ENV !== 'production' ? lanIPv4s() : [],
};

export default nextConfig;
