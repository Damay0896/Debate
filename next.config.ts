import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: ".next-link",
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
