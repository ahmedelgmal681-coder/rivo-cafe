import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Arena preview proxies every app through *.e2b.app.
  allowedDevOrigins: ["*.e2b.app", "localhost", "127.0.0.1"],
  images: {
    // Every photo is already resized and compressed at build time
    // (scripts/prep-images.py), so there is no runtime optimizer in the way.
    unoptimized: true,
  },
};

export default nextConfig;
