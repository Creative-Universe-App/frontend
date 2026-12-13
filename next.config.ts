import type { NextConfig } from "next";
import macros from "unplugin-parcel-macros";

const plugin = macros.webpack();

const nextConfig: NextConfig = {
  allowedDevOrigins: process.env.CLOUD_PREVIEW_HOSTNAME
    ? [process.env.CLOUD_PREVIEW_HOSTNAME]
    : [],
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
