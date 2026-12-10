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
  category: ArticleCategory;
  title: string;
  /** Meta description, 140–160 characters. */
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

export interface ProductContent {
  slug: string;
  name: string;
  /** Card line, max ~90 characters. */
  tagline: string;
  /** Commercial introduction beside the gallery, 2–3 sentences. */
  intro: string;
  metaTitle: string;
  metaDescription: string;
  imageAlt: string;
  galleryAlts: string[];
  overview: string[];
  /** Composition / identity rows: label + value. */
  identity: { label: string; value: string }[];
  /** Texture / appearance / aroma rows. */
  character: { label: string; value: string }[];
  difference: string;
  traditional: string;
  applications: string[];
  usage: string[];
  precautions: string[];
  bulkFormats: string[];
  retailFormats: string[];
  privateLabel: string;
  storage: string;
  faq: QA[];
}
