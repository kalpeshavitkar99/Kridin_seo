import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  
  eslint: {
    // ✅ Ignore ESLint errors during builds
    ignoreDuringBuilds: true,
  },
  typescript: {
    // ✅ Ignore TypeScript type errors during builds
    ignoreBuildErrors: true,
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} 
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
  
  
*/
