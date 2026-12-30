
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  experimental: {
    agentUpgrade: false,
  },

  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600],
    imageSizes: [96, 130, 170, 300],
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async redirects() {
    return [
      {
        source: "/sofa-fabric-lahore",
        destination: "/lahore-warehouse",
        permanent: true,
      },
      {
        source: "/sofa-fabric-karachi",
        destination: "/karachi-warehouse",
        permanent: true,
      },
      {
        source: "/products/curtain-fabric",
        destination: "/products/curtains",
        permanent: true,
      },
      {
        source: "/products/curtain-fabric/:path*",
        destination: "/products/curtains",
        permanent: true,
      },
      {
        source: "/products/sofa-fabric",
        destination: "/products/sofa",
        permanent: true,
      },
      {
        source: "/products/sofa-fabric/:path*",
        destination: "/products/sofa",
        permanent: true,
      },
    ];
  },

  async headers() {
    const securityHeaders = [
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
      },
      {
        key: "Content-Security-Policy",
        value:
          "default-src 'self'; img-src 'self' data: blob: https:; media-src 'self' blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'",
      },
    ];

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
