import Link from 'next/link';
import { href, type Locale } from '@/lib/i18n';
import JsonLd from './JsonLd';
import { breadcrumbSchema } from '@/lib/schema';

export default function Breadcrumbs({ items, lang }: { items: { name: string; path: string }[]; lang: Locale }) {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', ...breadcrumbSchema(items, lang) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-[var(--color-muted)]">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {items.map((it, i) => (
            <li key={it.path} className="flex items-center gap-2">
              {i > 0 ? <span aria-hidden className="text-[var(--color-line)]">/</span> : null}
              {i < items.length - 1 ? (
                <Link href={href(it.path, lang)} className="hover:text-[var(--color-ink)]">
                  {it.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-[var(--color-ink)]">
                  {it.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
