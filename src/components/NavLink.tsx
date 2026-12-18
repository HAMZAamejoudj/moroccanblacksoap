'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname() ?? '';
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`relative whitespace-nowrap py-2 text-[0.9rem] font-medium transition-colors hover:text-[var(--color-ink)] ${
        active ? 'text-[var(--color-ink)] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-[var(--color-accent)]' : 'text-[var(--color-muted)]'
      }`}
    >
      {children}
    </Link>
  );
}
