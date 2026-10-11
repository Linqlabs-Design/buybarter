import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false, // no dev badge in review captures
  images: {
    // Every photo is self-hosted in public/img and pre-encoded as responsive WebP variants.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [390, 640, 828, 1080, 1280, 1600],
    imageSizes: [256],
  },
};

export default nextConfig;
