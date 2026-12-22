import localFont from 'next/font/local';

/** One grotesque family for headings, text, navigation and forms (SIL Open Font License). */
export const hanken = localFont({
  src: [
    { path: '../fonts/hanken-grotesk-latin-wght-normal.woff2', weight: '100 900', style: 'normal' },
    { path: '../fonts/hanken-grotesk-latin-ext-wght-normal.woff2', weight: '100 900', style: 'normal' },
  ],
  variable: '--font-hanken',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
});

/** Arabic — only attached to the <html> element of /ar pages, so other locales never download it. */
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
  fallback: ['Tahoma', 'Arial', 'sans-serif'],
});
