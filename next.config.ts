import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "project.stas-rg.com",
      },
      {
        protocol: "https",
        hostname: "stasrg.telkomuniversity.ac.id",
      },
      {
        protocol: "https",
        hostname: "stas-rg.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
  async rewrites() {
    return [
      // Admin clean routes
      { source: "/admin", destination: "/dashboard/admin" },
      { source: "/admin/:tab", destination: "/dashboard/admin?tab=:tab" },
    ];
  },
};

export default nextConfig;

