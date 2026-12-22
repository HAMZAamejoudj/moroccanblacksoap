'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LOCALES, LOCALE_META, type Locale } from '@/lib/i18n';

function FlagSvg({ locale }: { locale: Locale }) {
  switch (locale) {
    case 'fr':
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] border border-white/15" aria-hidden="true">
          <rect width="8" height="16" fill="#002395" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#ED2939" />
        </svg>
      );
    case 'de':
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] border border-white/15" aria-hidden="true">
          <rect width="24" height="5.33" fill="#000000" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
        </svg>
      );
    case 'ar':
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] border border-white/15" aria-hidden="true">
          <rect width="24" height="16" fill="#C1272D" />
          <path
            d="M12 4.2l1.1 3.4h3.6l-2.9 2.1 1.1 3.4-2.9-2.1-2.9 2.1 1.1-3.4-2.9-2.1h3.6z"
            fill="none"
            stroke="#006233"
            strokeWidth="1.1"
          />
        </svg>
      );
    case 'en':
    default:
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] border border-white/15" aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.5" />
          <path d="M12 0v16M0 8h24" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="3" />
        </svg>
      );
  }
}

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
        className="flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-tint)]"
      >
        <FlagSvg locale={lang} />
        <ChevronDown aria-hidden className={`size-3.5 transition-transform ${open ? 'rotate-180' : ''}`} strokeWidth={1.8} />
      </button>
      {open ? (
        <ul className="absolute end-0 top-12 z-50 min-w-44 overflow-hidden rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] py-1 shadow-lg shadow-black/50">
          {LOCALES.map((l) => (
            <li key={l}>
              <Link
                href={`/${l}${rest}`}
                hrefLang={LOCALE_META[l].htmlLang}
                lang={LOCALE_META[l].htmlLang}
                aria-current={l === lang ? 'true' : undefined}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between gap-4 px-4 py-2.5 text-sm hover:bg-[var(--color-bg)] ${
                  l === lang ? 'font-bold text-[var(--color-ink)]' : 'text-[var(--color-ink)]'
                }`}
              >
                <span>{LOCALE_META[l].label}</span>
                <FlagSvg locale={l} />
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
