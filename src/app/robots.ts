import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

/**
 * All crawlers allowed, including AI search crawlers (OAI-SearchBot, PerplexityBot, Google-Extended…),
 * which is the owner's current setting. To opt out of AI *training* while staying in AI search,
 * add e.g. { userAgent: ['GPTBot', 'Google-Extended', 'CCBot'], disallow: '/' } — see docs/OWNER-CHECKLIST.md.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
