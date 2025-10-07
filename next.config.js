/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: [
      'picsum.photos',
      'images.unsplash.com',
      'res.cloudinary.com',
      'i.pravatar.cc',
    ],
  },
  async rewrites() {
    return [
      {
        source: '/api/backend/:path*',
        destination: 'http://localhost:3001/api/:path*'
      }
    ];
  }
};

module.exports = nextConfig;