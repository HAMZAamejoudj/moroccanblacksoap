'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function MobileMenu({
  items,
  secondary,
  cta,
  labels,
}: {
  items: { label: string; href: string }[];
  secondary: { label: string; href: string }[];
  cta: { label: string; href: string };
  labels: { menu: string; close: string };
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.menu}
        onClick={() => setOpen((v) => !v)}
        className="flex size-10 items-center justify-center rounded-full text-[var(--color-ink)] hover:bg-[var(--color-tint)]"
      >
        {open ? <X aria-hidden className="size-5" strokeWidth={1.6} /> : <Menu aria-hidden className="size-5" strokeWidth={1.6} />}
      </button>
      {open ? (
        <div id="mobile-menu" className="fixed inset-x-0 top-[4.5rem] z-40 h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-[var(--color-line)] bg-[var(--color-bg)]">
          <nav className="container-site flex flex-col py-6" aria-label={labels.menu}>
            {items.map((it) => (
              <Link
                key={it.href}
                href={it.href}
                aria-current={pathname === it.href ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className="display border-b border-[var(--color-line)] py-4 text-[1.75rem] text-[var(--color-ink)]"
              >
                {it.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              {secondary.map((it) => (
                <Link key={it.href} href={it.href} onClick={() => setOpen(false)} className="text-[var(--color-muted)] underline-offset-4 hover:underline">
                  {it.label}
                </Link>
              ))}
            </div>
            <Link href={cta.href} onClick={() => setOpen(false)} className="btn btn-primary mt-8 w-full">
              {cta.label}
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
