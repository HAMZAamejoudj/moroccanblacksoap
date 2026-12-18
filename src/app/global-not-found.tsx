import type { Metadata } from 'next';
import Link from 'next/link';
import { headers } from 'next/headers';
import { cormorant, inter, plexArabic } from '@/lib/fonts';
import { LOCALE_META, asLocale } from '@/lib/i18n';
import { getContent } from '@/content';
import { ZelligePattern } from '@/components/Zellige';
import './../styles/globals.css';

export const metadata: Metadata = { title: 'Page not found | Moroccan Black Soap', robots: { index: false } };

/** Localized 404 for every unknown URL; the locale comes from src/proxy.ts (x-site-locale). */
export default async function GlobalNotFound() {
  const lang = asLocale((await headers()).get('x-site-locale') ?? 'en');
  const { ui } = getContent(lang);
  const meta = LOCALE_META[lang];
  const links = [
    { href: `/${lang}/products`, label: ui.nav.products },
    { href: `/${lang}/bulk-order`, label: ui.nav.bulkOrder },
    { href: `/${lang}/private-label`, label: ui.nav.privateLabel },
    { href: `/${lang}/blog`, label: ui.nav.blog },
    { href: `/${lang}/contact`, label: ui.nav.contact },
  ];
  return (
    <html lang={meta.htmlLang} dir={meta.dir} className={`${inter.variable} ${cormorant.variable}${lang === 'ar' ? ` ${plexArabic.variable}` : ''}`}>
      <body className="min-h-screen">
        <div aria-hidden className="pointer-events-none fixed inset-0 text-[var(--color-accent)]">
          <ZelligePattern opacity={0.06} size={72} />
        </div>
        <main className="container-site relative py-28">
          <p className="eyebrow">404</p>
          <h1 className="display mt-4 text-[clamp(2.4rem,1.6rem+3vw,4rem)]">{ui.notFound.title}</h1>
          <p className="lead mt-6 max-w-xl">{ui.notFound.text}</p>
          <ul className="mt-10 flex flex-wrap gap-3">
            <li>
              <Link className="btn btn-primary" href={`/${lang}`}>{ui.notFound.home}</Link>
            </li>
            {links.map((l) => (
              <li key={l.href}>
                <Link className="btn btn-secondary" href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
