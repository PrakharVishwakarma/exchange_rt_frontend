// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*", // When you request /api/ticker...
        destination: "https://api.backpack.exchange/api/v1/:path*", // ...it goes to /api/v1/ticker
      },
    ];
  },
};

export default nextConfig;