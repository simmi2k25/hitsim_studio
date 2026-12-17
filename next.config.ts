import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // App-only type check during `next build`; tests are checked by `npm run typecheck`
  // (production installs on Render omit test tooling).
  typescript: { tsconfigPath: "tsconfig.build.json" },
  turbopack: {
    // Pin the project root (a stray lockfile exists higher up in the user folder)
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
