import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "**" }] },
  allowedDevOrigins: ['cursive-everyone-lumber.ngrok-free.dev'],
  // For ngrok
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', '*.ngrok-free.dev', 'cursive-everyone-lumber.ngrok-free.dev'],
    }
  }
};

export default nextConfig;
