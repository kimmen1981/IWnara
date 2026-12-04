import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Smaller photo transfers on mobile; browsers without AVIF use WebP.
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
