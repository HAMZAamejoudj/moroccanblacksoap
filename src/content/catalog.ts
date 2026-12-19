/**
 * SINGLE PRODUCT DATA SOURCE (locale-independent part). Per-locale text lives in
 * src/content/<locale>/products.ts and is type-checked against ProductContent.
 * The range grid, product pages, quote-form list, sitemap and JSON-LD are all generated from here.
 *
 * URLs are the ones already indexed on the live site — never rename a slug without a 308 redirect
 * in next.config.ts. Packaging sizes are variants of one product, never separate pages.
 */
export type Family = 'classic' | 'scented' | 'enriched' | 'sabounia' | 'botanical' | 'service';

export interface CatalogItem {
  slug: string;
  kind: 'product' | 'service';
  /** 'draft' products are built but not listed, not in the sitemap, and noindex. */
  status: 'live' | 'draft';
  family: Family;
  /** Colour dot on product cards (approximate paste colour). */
  color: string;
  /** SKU for Product JSON-LD — omitted until the owner provides real codes. */
  sku?: string; // TODO(HAMZA): internal SKU codes per product (optional)
  /** Main image (null → pattern placeholder tile). */
  image: string | null;
  /** [texture close-up, lifestyle] — null → placeholder + listed in TODO_HAMZA.md. */
  gallery: (string | null)[];
  related: string[];
  articles: string[];
  /** Addition to the olive Beldi base (structured data `material`). */
  addition: string | null;
  /** Silent clip (no audio) shown in a video section — files in public/video. */
  video?: { src: string; poster: string };
  /** Date this product's content last changed (sitemap lastmod). */
  updated: string;
}

export const CATALOG: CatalogItem[] = [
  {
    slug: 'natural-beldi-soap',
    kind: 'product',
    status: 'live',
    family: 'classic',
    color: '#4a3524',
    image: '/image/product-natural-beldi.webp',
    gallery: ['/image/home-beldi-soap-jar.webp', '/image/home-olive-ingredients.webp'],
    related: ['eucalyptus-black-soap', 'rhassoul-black-soap'],
    articles: ['what-is-moroccan-black-soap', 'how-to-use-moroccan-black-soap-hammam', 'beldi-soap-vs-african-black-soap'],
    addition: null,
    updated: '2026-12-18',
  },
  {
    slug: 'eucalyptus-black-soap',
    kind: 'product',
    status: 'live',
    family: 'scented',
    color: '#6b4a22',
    image: '/image/texture-eucalyptus-black-soap.webp',
    gallery: ['/image/product-eucalyptus.webp', '/image/black-soap-eucalyptus.webp'],
    related: ['natural-beldi-soap', 'rose-orange-blossom-black-soap'],
    articles: ['black-soap-formulations-compared', 'hammam-products-for-professional-spas', 'how-to-use-moroccan-black-soap-hammam'],
    addition: 'Eucalyptus essential oil',
    video: { src: '/video/eucalyptus-black-soap.mp4', poster: '/video/eucalyptus-black-soap-poster.webp' },
    updated: '2026-12-18',
  },
  {
    slug: 'rose-orange-blossom-black-soap',
    kind: 'product',
    status: 'live',
    family: 'scented',
    color: '#7a3f2c',
    image: '/image/product-rose-orange.webp',
    gallery: [null, '/image/about-gift-set.webp'], // TODO(HAMZA): texture close-up of the rose & orange blossom soap
    related: ['argan-oil-black-soap', 'aker-fassi-black-soap', 'natural-beldi-soap'],
    articles: ['black-soap-formulations-compared', 'bulk-vs-retail-ready-black-soap', 'private-label-black-soap-launch-guide'],
    addition: 'Rose and orange blossom',
    updated: '2026-12-18',
  },
  {
    slug: 'argan-oil-black-soap',
    kind: 'product',
    status: 'live',
    family: 'enriched',
    color: '#b8862e',
    image: '/image/texture-argan-oil-black-soap.webp',
    gallery: ['/image/product-argan-oil.webp', '/image/about-argan-jar.webp'],
    related: ['natural-beldi-soap', 'aker-fassi-black-soap', 'rose-orange-blossom-black-soap'],
    articles: ['black-soap-formulations-compared', 'private-label-black-soap-launch-guide', 'black-soap-marketing-claims-guide'],
    addition: 'Argan oil',
    video: { src: '/video/argan-oil-black-soap.mp4', poster: '/video/argan-oil-black-soap-poster.webp' },
    updated: '2026-12-18',
  },
  {
    slug: 'rhassoul-black-soap',
    kind: 'product',
    status: 'live',
    family: 'enriched',
    color: '#6e4f3a',
    image: '/image/product-rhassoul.webp',
    gallery: [null, '/image/about-kessa.webp'], // TODO(HAMZA): texture close-up of the rhassoul black soap
    related: ['natural-beldi-soap', 'nila-black-soap'],
    articles: ['hammam-products-for-professional-spas', 'black-soap-formulations-compared', 'how-to-use-moroccan-black-soap-hammam'],
    addition: 'Rhassoul (ghassoul) clay',
    updated: '2026-12-18',
  },
  {
    slug: 'aker-fassi-black-soap',
    kind: 'product',
    status: 'live',
    family: 'enriched',
    color: '#7b2f22',
    image: '/image/texture-aker-fassi-black-soap.webp',
    gallery: [null, null], // TODO(HAMZA): jar/packshot photo and lifestyle photo of the aker fassi black soap
    related: ['rose-orange-blossom-black-soap', 'argan-oil-black-soap', 'nila-black-soap'],
    articles: ['black-soap-formulations-compared', 'private-label-black-soap-launch-guide', 'black-soap-marketing-claims-guide'],
    addition: 'Aker fassi',
    video: { src: '/video/aker-fassi-black-soap.mp4', poster: '/video/aker-fassi-black-soap-poster.webp' },
    updated: '2026-12-18',
  },
  {
    slug: 'nila-black-soap',
    kind: 'product',
    status: 'live',
    family: 'enriched',
    color: '#1f3b73',
    image: '/image/texture-nila-black-soap.webp', // TODO(HAMZA): you described this photo as "aker fassi + nila" — confirm the nila soap's composition
    gallery: [null, null], // TODO(HAMZA): jar/packshot photo and lifestyle photo of the nila black soap
    related: ['aker-fassi-black-soap', 'rhassoul-black-soap', 'natural-beldi-soap'],
    articles: ['black-soap-formulations-compared', 'bulk-vs-retail-ready-black-soap', 'black-soap-marketing-claims-guide'],
    addition: 'Nila (blue)',
    video: { src: '/video/nila-black-soap.mp4', poster: '/video/nila-black-soap-poster.webp' },
    updated: '2026-12-18',
  },
  {
    slug: 'aker-fassi-sabounia',
    kind: 'product',
    status: 'live',
    family: 'sabounia',
    color: '#8b1f1b',
    image: '/image/product-aker-fassi-sabounia.webp',
    gallery: [null, null], // TODO(HAMZA): close-up of the aker fassi sabounia paste and a lifestyle photo
    related: ['aker-fassi-black-soap', 'nila-sabounia', 'rose-orange-blossom-black-soap'],
    articles: ['black-soap-formulations-compared', 'private-label-black-soap-launch-guide', 'black-soap-marketing-claims-guide'],
    addition: 'Aker fassi',
    updated: '2026-12-19',
  },
  {
    slug: 'nila-sabounia',
    kind: 'product',
    status: 'live',
    family: 'sabounia',
    color: '#1f3f9a',
    image: '/image/product-nila-sabounia.webp',
    gallery: [null, null], // TODO(HAMZA): close-up of the nila sabounia paste and a lifestyle photo
    related: ['nila-black-soap', 'aker-fassi-sabounia', 'natural-beldi-soap'],
    articles: ['black-soap-formulations-compared', 'private-label-black-soap-launch-guide', 'black-soap-marketing-claims-guide'],
    addition: 'Nila (blue)',
    updated: '2026-12-19',
  },
  {
    slug: 'dried-rose-buds',
    kind: 'product',
    status: 'live',
    family: 'botanical',
    color: '#8a4b86',
    image: '/image/product-dried-rose-buds.webp',
    gallery: [null, null], // TODO(HAMZA): close-up of a few buds and a lifestyle photo (hammam, gift box…)
    related: ['rose-orange-blossom-black-soap', 'aker-fassi-sabounia', 'natural-beldi-soap'],
    articles: ['hammam-products-for-professional-spas', 'bulk-vs-retail-ready-black-soap', 'black-soap-quality-documentation-guide'],
    addition: null,
    updated: '2026-12-19',
  },
  {
    slug: 'custom-formulations',
    kind: 'service',
    status: 'live',
    family: 'service',
    color: '#c9a35f',
    image: '/image/product-custom-formulations.webp',
    gallery: ['/image/about-production-fill.webp', '/image/about-labeling-line.webp'],
    related: ['natural-beldi-soap', 'argan-oil-black-soap', 'aker-fassi-black-soap'],
    articles: ['private-label-black-soap-launch-guide', 'black-soap-quality-documentation-guide', 'black-soap-marketing-claims-guide'],
    addition: null,
    updated: '2026-12-18',
  },
];

export const LIVE_CATALOG = CATALOG.filter((c) => c.status === 'live');
export const PRODUCT_SLUGS = CATALOG.map((p) => p.slug);

export function getCatalogItem(slug: string) {
  return CATALOG.find((p) => p.slug === slug);
}

/** Published articles followed by drafts. Drafts are built (noindex) but not listed. */
export const ARTICLE_SLUGS = [
  'what-is-moroccan-black-soap',
  'how-to-use-moroccan-black-soap-hammam',
  'black-soap-marketing-claims-guide',
  'beldi-soap-vs-african-black-soap',
  'black-soap-formulations-compared',
  'choose-moroccan-black-soap-supplier',
  'bulk-vs-retail-ready-black-soap',
  'private-label-black-soap-launch-guide',
  'hammam-products-for-professional-spas',
  'black-soap-quality-documentation-guide',
  'how-to-recognise-authentic-moroccan-black-soap',
  'hammam-ritual-step-by-step-for-spas',
  'private-label-black-soap-sample-to-first-order',
] as const;

export const ARTICLE_IMAGES: Record<string, string> = {
  'what-is-moroccan-black-soap': '/image/home-olive-ingredients.webp',
  'how-to-use-moroccan-black-soap-hammam': '/image/home-hammam-treatment.webp',
  'black-soap-marketing-claims-guide': '/image/about-labeling-line.webp',
  'beldi-soap-vs-african-black-soap': '/image/home-beldi-soap-jar.webp',
  'black-soap-formulations-compared': '/image/about-range.webp',
  'choose-moroccan-black-soap-supplier': '/image/about-open-jar.webp',
  'bulk-vs-retail-ready-black-soap': '/image/about-bulk-sizes.webp',
  'private-label-black-soap-launch-guide': '/image/private-label-jars-alt-cropped.webp',
  'hammam-products-for-professional-spas': '/image/about-hammam-scene.webp',
  'black-soap-quality-documentation-guide': '/image/about-production-fill.webp',
  'how-to-recognise-authentic-moroccan-black-soap': '/image/texture-eucalyptus-black-soap.webp',
  'hammam-ritual-step-by-step-for-spas': '/image/home-hammam-arm.webp',
  'private-label-black-soap-sample-to-first-order': '/image/private-label-jars-cropped.webp',
};

/** Content dates for static pages (sitemap lastmod reflects real content changes, not build time). */
export const PAGE_UPDATED: Record<string, string> = {
  '/': '2026-12-19',
  '/products': '2026-12-19',
  '/bulk-order': '2026-12-18',
  '/private-label': '2026-12-18',
  '/benefits': '2026-12-18',
  '/moroccan-black-soap-wholesale': '2026-12-10',
  '/blog': '2026-12-18',
  '/about': '2026-12-18',
  '/faq': '2026-12-19',
  '/contact': '2026-12-18',
  '/privacy-policy': '2026-12-18',
  '/terms': '2026-12-18',
};
