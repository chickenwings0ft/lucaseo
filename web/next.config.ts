import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
  async headers() {
    return [
      // Hashed files of the booking demo never change under the same name.
      { source: "/booking-demo/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/booking-demo/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  async redirects() {
    return [
      { source: "/clients/brilla", destination: "/clients/briya", permanent: true },
      // 301 redirects for old /en/ routes to new root routes
      {
        source: "/en/:path*",
        destination: "/:path*",
        permanent: true,
      },
      // 301 redirects for old Spanish routes (if indexed)
      {
        source: "/es",
        destination: "/",
        permanent: true,
      },
      {
        source: "/es/:path*",
        destination: "/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
