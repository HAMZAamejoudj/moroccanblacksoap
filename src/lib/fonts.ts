import localFont from 'next/font/local';

export const manrope = localFont({
  src: [
    { path: '../fonts/manrope-latin-wght-normal.woff2', weight: '200 800', style: 'normal' },
    { path: '../fonts/manrope-latin-ext-wght-normal.woff2', weight: '200 800', style: 'normal' },
  ],
  variable: '--font-manrope',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Arial'],
});

export const bodoni = localFont({
  src: [
    { path: '../fonts/bodoni-moda-latin-opsz-normal.woff2', weight: '400 900', style: 'normal' },
    { path: '../fonts/bodoni-moda-latin-ext-opsz-normal.woff2', weight: '400 900', style: 'normal' },
  ],
  variable: '--font-bodoni',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman'],
});

export const plexArabic = localFont({
  src: [
    { path: '../fonts/ibm-plex-sans-arabic-arabic-300-normal.woff2', weight: '300', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-plex-arabic',
  display: 'swap',
  preload: false,
  fallback: ['Tahoma', 'Arial'],
});
