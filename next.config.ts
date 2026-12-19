import type { NextConfig } from 'next';

const CANONICAL_HOST = 'www.moroccanblacksoap.com';

const nextConfig: NextConfig = {
  reactCompiler: true,
  // global-not-found.tsx handles URLs outside the four locales; /<locale>/… 404s use src/app/[lang]/not-found.tsx
  experimental: { globalNotFound: true },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 2048],
    imageSizes: [96, 160, 256, 384],
  },
  async redirects() {
    return [
      // Bare domain → www, every path (308). Vercel's domain setting should do the same; this is a safety net.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'moroccanblacksoap.com' }],
        destination: `https://${CANONICAL_HOST}/:path*`,
        permanent: true,
      },
      // Root → English homepage, server-side 308. No HTML page is ever served at "/".
      { source: '/', destination: '/en', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      { source: '/image/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/video/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
    ];
  },
};

export default nextConfig;
