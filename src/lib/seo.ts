import type { Metadata } from 'next';
import { LOCALES, LOCALE_META, href, type Locale } from './i18n';
import { SITE_URL } from './site';

/** Absolute URL for an unlocalized path in a locale. */
export function absoluteUrl(path: string, lang: Locale) {
  return `${SITE_URL}${href(path, lang)}`;
}

/** Self-referencing canonical + reciprocal hreflang for every locale + x-default (English). */
export function alternates(path: string, lang: Locale): Metadata['alternates'] {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[LOCALE_META[l].htmlLang] = absoluteUrl(path, l);
  languages['x-default'] = absoluteUrl(path, 'en');
  return { canonical: absoluteUrl(path, lang), languages };
}

export function pageMetadata(opts: {
  lang: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const { lang, path, title, description, image = '/image/home-beldi-soap-jar.webp', imageAlt, type = 'website' } = opts;
  const url = absoluteUrl(path, lang);
  return {
    title: opts.absoluteTitle === false ? title : { absolute: title },
    description,
    alternates: alternates(path, lang),
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: 'Moroccan Black Soap',
      locale: LOCALE_META[lang].ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => LOCALE_META[l].ogLocale),
      images: [{ url: `${SITE_URL}${image}`, alt: imageAlt ?? title }],
      ...(type === 'article' ? { publishedTime: opts.publishedTime, modifiedTime: opts.modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE_URL}${image}`] },
  };
}
