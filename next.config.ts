import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.107"],
  // Monorepo root (E:\apexverse) holds the shared node_modules. Needed explicitly because
  // this app has its own .git, which otherwise stops Next from looking above it.
  turbopack: { root: path.join(__dirname, "../../..") },
  // keep all your existing config here
};

export default nextConfig;