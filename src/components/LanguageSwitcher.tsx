'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LOCALES, LOCALE_META, type Locale } from '@/lib/i18n';

/** Switches to the same page in another language (every page exists in all four locales). */
export default function LanguageSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname() || `/${lang}`;
  const rest = pathname.replace(/^\/(en|fr|ar|de)(?=\/|$)/, '');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${label}: ${LOCALE_META[lang].label}`}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-sand)]"
      >
        <Globe aria-hidden className="size-4" strokeWidth={1.6} />
        {LOCALE_META[lang].short}
      </button>
      {open ? (
        <ul className="absolute end-0 top-12 z-50 min-w-44 overflow-hidden rounded-md border border-[var(--color-line)] bg-[var(--color-paper)] py-1 shadow-lg shadow-black/5">
          {LOCALES.map((l) => (
            <li key={l}>
              <Link
                href={`/${l}${rest}`}
                hrefLang={LOCALE_META[l].htmlLang}
                lang={LOCALE_META[l].htmlLang}
                aria-current={l === lang ? 'true' : undefined}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between gap-4 px-4 py-2.5 text-sm hover:bg-[var(--color-stone)] ${
                  l === lang ? 'font-bold text-[var(--color-olive-deep)]' : 'text-[var(--color-ink)]'
                }`}
              >
                <span>{LOCALE_META[l].label}</span>
                <span className="text-xs text-[var(--color-muted)]">{LOCALE_META[l].short}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
