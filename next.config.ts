import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "shadcnuikit.com",
      },
    ],
  },
};

export default nextConfig;
