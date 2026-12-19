/**
 * Content model shared by all locales. English is the reference; fr/ar/de must provide the same shape.
 *
 * Inline text in any string supports **bold** and [link text](/unlocalized/path) — the renderer adds
 * the locale prefix to internal links.
 */

export type Block =
  | { t: 'p'; text: string }
  | { t: 'h2'; text: string; id: string }
  | { t: 'h3'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { t: 'note'; title?: string; text: string }
  | { t: 'img'; src: string; alt: string; caption?: string };

export interface QA {
  q: string;
  a: string;
}

export type ArticleCategory = 'ritual' | 'knowledge' | 'sourcing' | 'private-label' | 'quality';

export interface ArticleContent {
  /** Same slug in every locale. */
  slug: string;
  /** 'draft' = outline only: noindex, not listed, not in the sitemap. Default 'live'. */
  status?: 'live' | 'draft';
  category: ArticleCategory;
  title: string;
  /** SEO <title>, ≤ 60 characters (the H1 keeps the full `title`). */
  metaTitle?: string;
  /** Meta description, 140–155 characters. */
  description: string;
  /** One or two sentences for cards. */
  excerpt: string;
  image: string;
  imageAlt: string;
  /** ISO date of first publication. */
  date: string;
  updated?: string;
  relatedProducts: string[];
  relatedArticles: string[];
  body: Block[];
  faq?: QA[];
  sources?: { label: string; url: string }[];
  cta: { title: string; text: string; label: string; href: string };
}

/**
 * Per-locale product content. Any value may start with "TODO(HAMZA):" — it is listed in TODO_HAMZA.md,
 * shown as a yellow chip on preview builds and as neutral "on request" text in production.
 */
export interface ProductContent {
  slug: string;
  name: string;
  /** Optional quick facts beside the gallery (override the site-wide black-soap MOQ / private-label line). */
  quickFacts?: { moq: string; privateLabel: string };
  /** Card line, max ~90 characters. */
  tagline: string;
  /** Short pitch beside the gallery, 2–3 sentences. */
  intro: string;
  metaTitle: string;
  metaDescription: string;
  imageAlt: string;
  /** Alt texts for catalog gallery[0..] (texture close-up, lifestyle). */
  galleryAlts: string[];
  /** 2–3 short sensory/use tags, e.g. "Cleansing", "Softness". */
  tags: string[];
  /** 3–4 paragraphs. */
  overview: string[];
  keyPoints: string[];
  idealFor: string[];
  usage: string[];
  precautions: string[];
  /** Specification table rows (label + value). */
  specs: { label: string; value: string }[];
  difference: string;
  traditional: string;
  bulkFormats: string[];
  retailFormats: string[];
  privateLabel: string;
  storage: string;
  faq: QA[];
}
