/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@hind-guru/config",
    "@hind-guru/types",
    "@hind-guru/validation",
    "@hind-guru/api-client",
    "@hind-guru/ui",
  ],
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
      {
        source: "/(admin|dashboard|account|faculty-portal|api)/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/video-gallery", destination: "/gallery", permanent: true },
      { source: "/guru-shorts", destination: "/gallery", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "thehindguru.com",
      },
    ],
  },
};

export default nextConfig;
