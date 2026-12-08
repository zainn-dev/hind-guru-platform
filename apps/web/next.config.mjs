/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@hind-guru/config",
    "@hind-guru/types",
    "@hind-guru/validation",
    "@hind-guru/api-client",
    "@hind-guru/ui",
  ],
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
