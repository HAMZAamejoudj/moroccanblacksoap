import Link from 'next/link';
import { href, type Locale } from '@/lib/i18n';
import { LOGO_LIGHT } from '@/lib/site';
import type { UI } from '@/content/en/ui';
import { COMPANY } from '@/content/business';
import LanguageSwitcher from './LanguageSwitcher';
import MobileMenu from './MobileMenu';
import NavLink from './NavLink';

export default function Header({ lang, ui }: { lang: Locale; ui: UI }) {
  const items = [
    { label: ui.nav.products, href: href('/products', lang) },
    { label: ui.nav.benefits, href: href('/benefits', lang) },
    { label: ui.nav.privateLabel, href: href('/private-label', lang) },
    { label: ui.nav.bulkOrder, href: href('/bulk-order', lang) },
    { label: ui.nav.blog, href: href('/blog', lang) },
    { label: ui.nav.contact, href: href('/contact', lang) },
  ];
  const secondary = [
    { label: ui.nav.about, href: href('/about', lang) },
    { label: ui.nav.faq, href: href('/faq', lang) },
    { label: ui.nav.wholesaleGuide, href: href('/moroccan-black-soap-wholesale', lang) },
  ];
  const cta = { label: ui.cta.quote, href: href('/contact', lang) };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[color-mix(in_srgb,var(--color-bg)_90%,transparent)] backdrop-blur-md">
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
        <Link href={href('/', lang)} className="flex shrink-0 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_LIGHT} alt={COMPANY.brandLine} width={64} height={53} className="h-[3.6rem] w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-7 xl:flex">
          {items.map((it) => (
            <NavLink key={it.href} href={it.href}>
              {it.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <LanguageSwitcher lang={lang} label={ui.nav.language} />
          <Link href={cta.href} className="btn btn-primary hidden min-h-10 px-5 py-2 text-[0.85rem] sm:inline-flex">
            {cta.label}
          </Link>
          <MobileMenu items={items} secondary={secondary} cta={cta} labels={{ menu: ui.nav.menu, close: ui.nav.close }} />
        </div>
      </div>
    </header>
  );
}
