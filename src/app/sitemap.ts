import type { MetadataRoute } from 'next';
import { LOCALES, LOCALE_META } from '@/lib/i18n';
import { absoluteUrl } from '@/lib/seo';
import { ARTICLE_SLUGS, CATALOG } from '@/content/catalog';
import { getContent } from '@/content';

export const dynamic = 'force-static';

const LAST_MODIFIED = '2026-12-10';

/** One entry per locale with reciprocal hreflang alternates (incl. x-default). */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; priority: number; lastModified?: string }[] = [
    { path: '/', priority: 1 },
    { path: '/products', priority: 0.9 },
    ...CATALOG.map((c) => ({ path: `/products/${c.slug}`, priority: 0.85 })),
    { path: '/bulk-order', priority: 0.9 },
    { path: '/private-label', priority: 0.9 },
    { path: '/benefits', priority: 0.8 },
    { path: '/moroccan-black-soap-wholesale', priority: 0.8 },
    { path: '/blog', priority: 0.7 },
    ...ARTICLE_SLUGS.map((s) => ({ path: `/blog/${s}`, priority: 0.7, lastModified: getContent('en').articles.find((a) => a.slug === s)?.updated ?? getContent('en').articles.find((a) => a.slug === s)?.date })),
    { path: '/about', priority: 0.6 },
    { path: '/faq', priority: 0.6 },
    { path: '/contact', priority: 0.7 },
    { path: '/privacy-policy', priority: 0.2 },
    { path: '/terms', priority: 0.2 },
  ];
  return paths.flatMap(({ path, priority, lastModified }) =>
    LOCALES.map((lang) => ({
      url: absoluteUrl(path, lang),
      lastModified: lastModified ?? LAST_MODIFIED,
      priority,
      alternates: {
        languages: {
          ...Object.fromEntries(LOCALES.map((l) => [LOCALE_META[l].htmlLang, absoluteUrl(path, l)])),
          'x-default': absoluteUrl(path, 'en'),
        },
      },
    })),
  );
}
