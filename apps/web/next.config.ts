import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@acme/ui", "@acme/contracts", "@acme/utils"],
  experimental: {
    useTypeScriptCli: true,
  },
};

export default nextConfig;
