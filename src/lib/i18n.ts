export const LOCALES = ['en', 'fr', 'ar', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<
  Locale,
  { label: string; short: string; dir: 'ltr' | 'rtl'; htmlLang: string; ogLocale: string; dateLocale: string }
> = {
  en: { label: 'English', short: 'EN', dir: 'ltr', htmlLang: 'en', ogLocale: 'en_US', dateLocale: 'en-GB' },
  fr: { label: 'Français', short: 'FR', dir: 'ltr', htmlLang: 'fr', ogLocale: 'fr_FR', dateLocale: 'fr-FR' },
  ar: { label: 'العربية', short: 'AR', dir: 'rtl', htmlLang: 'ar', ogLocale: 'ar_MA', dateLocale: 'ar-MA' },
  de: { label: 'Deutsch', short: 'DE', dir: 'ltr', htmlLang: 'de', ogLocale: 'de_DE', dateLocale: 'de-DE' },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function asLocale(value: string): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

/** Prefix an unlocalized site path ("/products") with the locale ("/fr/products"). Keeps #hash and external URLs. */
export function href(path: string, lang: Locale): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `/${lang}${clean === '/' ? '' : clean}`;
}
