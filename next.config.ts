import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false, // no dev badge in review captures
  images: {
    // Every photo is self-hosted in public/img; nothing is hot-linked.
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 2000],
  },
};

export default nextConfig;
