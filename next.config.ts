import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    imageSizes: [48, 64, 96, 128, 192, 256, 384],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    qualities: [75, 90, 95],
  },
};

export default nextConfig;
