/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@hind-guru/config",
    "@hind-guru/types",
    "@hind-guru/validation",
    "@hind-guru/api-client",
    "@hind-guru/ui",
  ],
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
