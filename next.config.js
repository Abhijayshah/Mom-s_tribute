/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  // Production optimizations
  swcMinify: true,
  reactStrictMode: true,
  // Optional: Enable output standalone for Docker/self-hosting
  // output: 'standalone',
}

module.exports = nextConfig