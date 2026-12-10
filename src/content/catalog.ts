/**
 * Locale-independent product catalogue. URLs are the ones already indexed on the live site —
 * do not rename slugs without adding a permanent redirect in vercel.json.
 *
 * Packaging sizes are variants of one product, never separate pages.
 */
export interface CatalogItem {
  slug: string;
  kind: 'product' | 'service';
  image: string;
  gallery: string[];
  related: string[];
  articles: string[];
  /** Additions beyond the olive Beldi base — used for structured data and filters. */
  addition: string | null;
}

export const CATALOG: CatalogItem[] = [
  {
    slug: 'natural-beldi-soap',
    kind: 'product',
    image: '/image/product-natural-beldi.webp',
    gallery: ['/image/home-beldi-soap-jar.webp', '/image/home-olive-ingredients.webp'],
    related: ['eucalyptus-black-soap', 'rhassoul-black-soap', 'argan-oil-black-soap'],
    articles: ['what-is-moroccan-black-soap', 'how-to-use-moroccan-black-soap-hammam', 'beldi-soap-vs-african-black-soap'],
    addition: null,
  },
  {
    slug: 'eucalyptus-black-soap',
    kind: 'product',
    image: '/image/product-eucalyptus.webp',
    gallery: ['/image/black-soap-eucalyptus.webp', '/image/home-hammam-treatment.webp'],
    related: ['natural-beldi-soap', 'rhassoul-black-soap', 'rose-orange-blossom-black-soap'],
    articles: ['black-soap-formulations-compared', 'hammam-products-for-professional-spas', 'how-to-use-moroccan-black-soap-hammam'],
    addition: 'Eucalyptus essential oil',
  },
  {
    slug: 'argan-oil-black-soap',
    kind: 'product',
    image: '/image/product-argan-oil.webp',
    gallery: ['/image/about-argan-jar.webp', '/image/about-bulk-sizes.webp'],
    related: ['natural-beldi-soap', 'rose-orange-blossom-black-soap', 'custom-formulations'],
    articles: ['black-soap-formulations-compared', 'private-label-black-soap-launch-guide', 'black-soap-marketing-claims-guide'],
    addition: 'Argan oil',
  },
  {
    slug: 'rose-orange-blossom-black-soap',
    kind: 'product',
    image: '/image/product-rose-orange.webp',
    gallery: ['/image/about-gift-set.webp', '/image/about-range.webp'],
    related: ['argan-oil-black-soap', 'natural-beldi-soap', 'custom-formulations'],
    articles: ['black-soap-formulations-compared', 'bulk-vs-retail-ready-black-soap', 'private-label-black-soap-launch-guide'],
    addition: 'Rose and orange blossom',
  },
  {
    slug: 'rhassoul-black-soap',
    kind: 'product',
    image: '/image/product-rhassoul.webp',
    gallery: ['/image/about-kessa.webp', '/image/home-kessa-glove.webp'],
    related: ['natural-beldi-soap', 'eucalyptus-black-soap', 'argan-oil-black-soap'],
    articles: ['hammam-products-for-professional-spas', 'black-soap-formulations-compared', 'how-to-use-moroccan-black-soap-hammam'],
    addition: 'Rhassoul (ghassoul) clay',
  },
  {
    slug: 'custom-formulations',
    kind: 'service',
    image: '/image/product-custom-formulations.webp',
    gallery: ['/image/about-production-fill.webp', '/image/about-labeling-line.webp'],
    related: ['natural-beldi-soap', 'argan-oil-black-soap', 'rose-orange-blossom-black-soap'],
    articles: ['private-label-black-soap-launch-guide', 'black-soap-quality-documentation-guide', 'black-soap-marketing-claims-guide'],
    addition: null,
  },
];

export const PRODUCT_SLUGS = CATALOG.map((p) => p.slug);

export function getCatalogItem(slug: string) {
  return CATALOG.find((p) => p.slug === slug);
}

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
};
