import type { Locale } from '@/lib/i18n';
import type { UI } from './en/ui';
import type { Pages } from './en/pages';
import type { ArticleContent, ProductContent } from './types';
import en from './en';
import fr from './fr';
import ar from './ar';
import de from './de';

export interface SiteContent {
  ui: UI;
  pages: Pages;
  products: ProductContent[];
  articles: ArticleContent[];
}

const ALL: Record<Locale, SiteContent> = { en, fr, ar, de };

export function getContent(locale: Locale): SiteContent {
  return ALL[locale];
}

export function getProductContent(locale: Locale, slug: string) {
  return ALL[locale].products.find((p) => p.slug === slug);
}

export function getArticle(locale: Locale, slug: string) {
  return ALL[locale].articles.find((a) => a.slug === slug);
}

/** Replace {key} placeholders. */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? `{${k}}`));
}
