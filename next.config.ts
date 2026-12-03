import type { NextConfig } from "next";

const buildMode =
  process.env.UKDBUK_BUILD_MODE ?? "production";

if (buildMode !== "local" && buildMode !== "production") {
  throw new Error("Invalid UKDBUK build mode.");
}

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },

  env: {
    UKDBUK_BUILD_MODE: buildMode,
  },
};

export default nextConfig;