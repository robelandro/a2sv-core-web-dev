import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // TODO: need to be more restrictive in production
      },
      {
        protocol: "http",
        hostname: "**", // TODO: need to be more restrictive in production
      },
    ],
  },
};

export default nextConfig;
