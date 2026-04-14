import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Allow tunnel origins for HMR and dev resources
  allowedDevOrigins: ["*.lhr.life", "*.serveousercontent.com", "*.loca.lt"],
  experimental: {
    serverActions: {
      allowedOrigins: ["*.lhr.life", "*.serveousercontent.com", "*.loca.lt"],
    },
  },
};

export default nextConfig;
