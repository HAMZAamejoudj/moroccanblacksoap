import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Moroccan Black Soap — Wholesale & Private Label',
    short_name: 'Black Soap',
    description: 'Authentic Moroccan black soap (savon beldi) for hammams, spas and beauty brands.',
    start_url: '/en',
    display: 'browser',
    background_color: '#f4eee3',
    theme_color: '#1f2a1f',
    icons: [
      { src: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
