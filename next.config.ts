import type { NextConfig } from "next";

// Cloudflare Pages builds run with CF_PAGES=1 and need a static export.
// Set STATIC_EXPORT=1 locally to reproduce that build. Vercel keeps the
// default server build with on-demand image optimization and redirects.
const isStaticExport =
  process.env.CF_PAGES === "1" || process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export" as const,
        images: { unoptimized: true },
      }
    : {
        async redirects() {
          return [
            {
              source: "/",
              destination: "/id",
              permanent: false,
            },
          ];
        },
        images: {
          formats: ["image/avif", "image/webp"],
        },
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
