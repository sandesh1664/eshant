import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75, 85, 90],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2560],
  },
  allowedDevOrigins: ["*.e2b.app"],
};

export default nextConfig;
