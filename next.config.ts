import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Every photo is already resized and compressed at build time
    // (scripts/prep-images.py), so there is no runtime optimizer in the way.
    unoptimized: true,
  },
};

export default nextConfig;
