import { COMPANY } from '@/content/business';
import { SITE_URL, LOGO } from './site';
import { absoluteUrl } from './seo';
import type { Locale } from './i18n';

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: COMPANY.brand,
    alternateName: COMPANY.brandLine,
    url: `${SITE_URL}/en`,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}${LOGO}` },
    email: COMPANY.email,
    telephone: COMPANY.phoneE164,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: COMPANY.email,
        telephone: COMPANY.phoneE164,
        url: COMPANY.whatsapp,
        availableLanguage: ['English', 'French', 'Arabic'],
        areaServed: 'Worldwide',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.city,
      addressCountry: COMPANY.address.country,
    },
    ...(COMPANY.legalName.startsWith('TODO') ? {} : { legalName: COMPANY.legalName }),
    parentOrganization: { '@type': 'Organization', name: COMPANY.operator },
    sameAs: [...COMPANY.sameAs],
    knowsAbout: ['Moroccan black soap', 'Beldi soap', 'Hammam', 'Private label cosmetics'],
  };
}

export function websiteSchema(lang: Locale) {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: COMPANY.brand,
    inLanguage: lang,
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[], lang: Locale) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path, lang),
    })),
  };
}

export function webPageSchema(opts: { lang: Locale; path: string; name: string; description: string; type?: string }) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${absoluteUrl(opts.path, opts.lang)}#webpage`,
    url: absoluteUrl(opts.path, opts.lang),
    name: opts.name,
    description: opts.description,
    inLanguage: opts.lang,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
