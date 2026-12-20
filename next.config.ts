import type { NextConfig } from "next";
import macros from "unplugin-parcel-macros";

const plugin = macros.webpack();

const nextConfig: NextConfig = {
  allowedDevOrigins: process.env.CLOUD_PREVIEW_HOSTNAME
    ? [process.env.CLOUD_PREVIEW_HOSTNAME]
    : [],
  async redirects() {
    if (process.env.NODE_ENV !== "development" || process.env.CU_PORTAL_STAGING !== "1") return [];

    return [{
      source: "/",
      destination: "/login",
      permanent: false,
      missing: [{ type: "header", key: "cookie" }],
    }];
  },
  async rewrites() {
    const origin = process.env.CU_LOCAL_LOGIN_ORIGIN;
    if (process.env.NODE_ENV !== "development" || process.env.CU_PORTAL_STAGING === "1" || !origin) {
      return [];
    }

    if (!/^http:\/\/127\.0\.0\.1:\d{1,5}$/.test(origin)) {
      throw new Error("CU_LOCAL_LOGIN_ORIGIN must be an HTTP loopback origin with a port.");
    }

    return ["csrf", "login", "logout", "session", "onboarding", "account/:path*", "messages/:path*"].map((action) => ({
      source: `/api/portal/${action}`,
      destination: `${origin}/api/portal/${action}`,
    }));
  },
  webpack(config) {
    // Generated macro CSS modules are virtual and must be recreated on each build.
    config.cache = { type: "memory" };
    config.plugins.push(plugin);

    config.optimization.splitChunks ||= {};
    config.optimization.splitChunks.cacheGroups ||= {};

    config.optimization.splitChunks.cacheGroups.s2 = {
      name: "s2-styles",
      test(module: {
        type: string;
        identifier(): string;
      }) {
        return (
          (module.type === "css/mini-extract" &&
            module.identifier().includes("@react-spectrum/s2")) ||
          /macro-(.*?)\.css/.test(module.identifier())
        );
      },
      chunks: "all",
      enforce: true,
    };

    return config;
  },
};

export default nextConfig;
