import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // TypeScript 7 exposes a native CLI rather than the legacy compiler API.
    useTypeScriptCli: true,
  },
};

export default nextConfig;
