import type { NextConfig } from 'next';

/**
 * Static export (the site is hosted on Vercel as static files; public/.htaccess keeps it
 * deployable on Apache/cPanel too). Redirects live in vercel.json and .htaccess because
 * next.config redirects are not applied to a static export.
 */
const nextConfig: NextConfig = {
  reactCompiler: true,
  output: 'export',
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
};

export default nextConfig;
