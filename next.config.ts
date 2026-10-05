import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false, // no dev badge in review captures
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
