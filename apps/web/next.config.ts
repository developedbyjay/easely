import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // { protocol: "https", hostname: "images.unsplash.com" },
      // { protocol: "https", hostname: "example.com" },
      // Allow all remote images (for development purposes, i will restrict this in production)
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
};

export default nextConfig;
