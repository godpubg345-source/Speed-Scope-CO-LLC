import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  // Exclude .agent-skills folder from being processed
  turbopack: {
    root: process.cwd(),
  },

  // Webpack exclude pattern for skills folder
  webpack: (config) => {
    config.watchOptions = {
      ...config.watchOptions,
      ignored: ['**/.agent-skills/**', '**/node_modules/**'],
    };
    return config;
  },
};

export default nextConfig;
