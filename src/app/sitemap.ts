import type { MetadataRoute } from 'next';
import { LOCALES, LOCALE_META } from '@/lib/i18n';
import { absoluteUrl } from '@/lib/seo';
import { LIVE_CATALOG, PAGE_UPDATED } from '@/content/catalog';
import { getContent } from '@/content';

/**
 * One entry per page and locale, with reciprocal hreflang alternates (incl. x-default → en).
 * lastmod comes from the content itself (PAGE_UPDATED, catalog `updated`, article date/updated),
 * not from the build time. Drafts are excluded.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getContent('en').articles.filter((a) => a.status !== 'draft');
  const entries: { path: string; lastModified: string; priority: number }[] = [
    ...Object.entries(PAGE_UPDATED).map(([path, d]) => ({
      path,
      lastModified: d,
      priority: path === '/' ? 1 : ['/products', '/bulk-order', '/private-label'].includes(path) ? 0.9 : path.startsWith('/privacy') || path === '/terms' ? 0.2 : 0.7,
    })),
    ...LIVE_CATALOG.map((c) => ({ path: `/products/${c.slug}`, lastModified: c.updated, priority: 0.85 })),
    ...articles.map((a) => ({ path: `/blog/${a.slug}`, lastModified: a.updated ?? a.date, priority: 0.6 })),
  ];
  return entries.flatMap(({ path, lastModified, priority }) =>
    LOCALES.map((lang) => ({
      url: absoluteUrl(path, lang),
      lastModified,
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
