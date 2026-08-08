import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   output: "export",
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["172.20.96.1"],
};

export default nextConfig;
