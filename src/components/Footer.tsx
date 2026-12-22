import Link from 'next/link';
import { Mail, MessageCircle, MapPin } from 'lucide-react';
import { href, type Locale } from '@/lib/i18n';
import { LOGO_LIGHT } from '@/lib/site';
import { COMPANY } from '@/content/business';
import { ZelligePattern } from './Zellige';
import Fact from './Fact';
import { isTodo, SHOW_TODOS } from '@/lib/todo';
import type { SiteContent } from '@/content';

export default function Footer({ lang, content }: { lang: Locale; content: SiteContent }) {
  const { ui, products } = content;
  const year = 2026;
  const col = (title: string, links: { label: string; path: string }[]) => (
    <div>
      <h2 className="eyebrow mb-4 !text-[var(--color-brass)]">{title}</h2>
      <ul className="space-y-2.5 text-[0.95rem]">
        {links.map((l) => (
          <li key={l.path}>
            <Link href={href(l.path, lang)} className="text-[#d6d0c5] hover:text-[var(--color-brass)]">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="relative mt-28 overflow-hidden border-t border-[var(--color-line)] bg-[var(--color-night)] text-[var(--color-ink)]">
      <div aria-hidden className="pointer-events-none absolute inset-0 text-[var(--color-brass)]">
        <ZelligePattern opacity={0.07} size={88} />
      </div>
      <div className="container-site relative grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element -- small SVG logo */}
            <img src={LOGO_LIGHT} alt={COMPANY.brandLine} width={96} height={80} loading="lazy" className="h-20 w-auto" />
          </div>
          <p className="mt-5 text-sm font-semibold text-[var(--color-brass)]">{COMPANY.brandLine}</p>
          <p className="mt-3 max-w-sm text-[0.95rem] text-[var(--color-muted)]">{ui.footer.intro}</p>
          <ul className="mt-6 space-y-2 text-[0.95rem]">
            <li className="flex items-center gap-2.5">
              <Mail aria-hidden className="size-4 text-[var(--color-brass)]" strokeWidth={1.6} />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-[var(--color-brass)]">{COMPANY.email}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle aria-hidden className="size-4 text-[var(--color-brass)]" strokeWidth={1.6} />
              <a href={COMPANY.whatsapp} rel="noopener" className="hover:text-[var(--color-brass)]" dir="ltr">
                {COMPANY.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-[var(--color-muted)]">
              <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-[var(--color-brass)]" strokeWidth={1.6} />
              <span dir="ltr">{COMPANY.address.street}, {COMPANY.address.city}, {COMPANY.address.countryName}</span>
            </li>
          </ul>
        </div>
        <div className="grid gap-10 sm:grid-cols-3 md:col-span-8">
          {col(ui.nav.products, products.map((p) => ({ label: p.name, path: `/products/${p.slug}` })))}
          {col(ui.footer.supply, [
            { label: ui.nav.bulkOrder, path: '/bulk-order' },
            { label: ui.nav.privateLabel, path: '/private-label' },
            { label: ui.nav.wholesaleGuide, path: '/moroccan-black-soap-wholesale' },
            { label: ui.nav.contact, path: '/contact' },
          ])}
          {col(ui.footer.learn, [
            { label: ui.nav.benefits, path: '/benefits' },
            { label: ui.nav.blog, path: '/blog' },
            { label: ui.nav.faq, path: '/faq' },
            { label: ui.nav.about, path: '/about' },
          ])}
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-site grid gap-4 py-6 text-sm text-[var(--color-muted)] md:grid-cols-[1fr_auto] md:items-start">
          <dl className="grid gap-x-8 gap-y-1 sm:grid-cols-[auto_1fr]">
            <dt className="font-semibold text-[#d6d0c5]">{ui.footer.legalNameLabel}</dt>
            <dd><Fact value={COMPANY.legalName} lang={lang} fallback={COMPANY.operator} /></dd>
            {!isTodo(COMPANY.registration) || SHOW_TODOS ? (
              <>
                <dt className="font-semibold text-[#d6d0c5]">{ui.footer.registrationLabel}</dt>
                <dd><Fact value={COMPANY.registration} lang={lang} fallback="" /></dd>
              </>
            ) : null}
            <dt className="sr-only">©</dt>
            <dd className="sm:col-span-2 sm:mt-2">© {year} {ui.siteName}. {ui.footer.operatedBy}</dd>
          </dl>
          <div className="flex gap-6">
            <Link href={href('/privacy-policy', lang)} className="hover:text-[var(--color-brass)]">{ui.footer.privacy}</Link>
            <Link href={href('/terms', lang)} className="hover:text-[var(--color-brass)]">{ui.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
