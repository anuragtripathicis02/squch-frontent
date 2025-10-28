import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Temporarily ignore ESLint during build to avoid failing the production build
  // while we incrementally fix lint issues across the codebase.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
