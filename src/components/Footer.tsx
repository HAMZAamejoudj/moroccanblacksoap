import Link from 'next/link';
import { Mail, MessageCircle, MapPin } from 'lucide-react';
import { href, type Locale } from '@/lib/i18n';
import { LOGO } from '@/lib/site';
import { COMPANY } from '@/content/business';
import type { SiteContent } from '@/content';

export default function Footer({ lang, content }: { lang: Locale; content: SiteContent }) {
  const { ui, products } = content;
  const year = 2026;
  const col = (title: string, links: { label: string; path: string }[]) => (
    <div>
      <h2 className="eyebrow mb-4 !text-[var(--color-muted)]">{title}</h2>
      <ul className="space-y-2.5 text-[0.95rem]">
        {links.map((l) => (
          <li key={l.path}>
            <Link href={href(l.path, lang)} className="text-[var(--color-ink)] hover:text-[var(--color-accent)]">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="mt-24 border-t border-[var(--color-line)] bg-[var(--color-surface)]">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt={ui.siteName} width={96} height={80} loading="lazy" className="h-20 w-auto" />
          <p className="mt-5 max-w-sm text-[0.95rem] text-[var(--color-muted)]">{ui.footer.intro}</p>
          <ul className="mt-6 space-y-2 text-[0.95rem]">
            <li className="flex items-center gap-2.5">
              <Mail aria-hidden className="size-4 text-[var(--color-accent)]" strokeWidth={1.6} />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-[var(--color-accent)]">{COMPANY.email}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle aria-hidden className="size-4 text-[var(--color-accent)]" strokeWidth={1.6} />
              <a href={COMPANY.whatsapp} rel="noopener" className="hover:text-[var(--color-accent)]" dir="ltr">
                {COMPANY.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-[var(--color-muted)]">
              <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-[var(--color-accent)]" strokeWidth={1.6} />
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
      <div className="border-t border-[var(--color-line)]">
        <div className="container-site flex flex-col gap-3 py-6 text-sm text-[var(--color-muted)] md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {ui.siteName}. {ui.footer.operatedBy}
          </p>
          <div className="flex gap-6">
            <Link href={href('/privacy-policy', lang)} className="hover:text-[var(--color-ink)]">{ui.footer.privacy}</Link>
            <Link href={href('/terms', lang)} className="hover:text-[var(--color-ink)]">{ui.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
