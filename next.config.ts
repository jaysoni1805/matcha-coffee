import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: {
    appIsrStatus: false,
  },
  // Allow tunnel origins for HMR and dev resources
  // @ts-ignore - allowedDevOrigins is a valid but sometimes hidden config in newer Next.js
  allowedDevOrigins: ["*.lhr.life", "*.serveousercontent.com", "*.loca.lt"],
  experimental: {
    serverActions: {
      allowedOrigins: ["*.lhr.life", "*.serveousercontent.com", "*.loca.lt"],
    },
  },
};

export default nextConfig;
