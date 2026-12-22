import Link from 'next/link';
import { FileCheck2, FileText, ShieldCheck, Stamp } from 'lucide-react';
import type { UI } from '@/content/en/ui';
import { href, type Locale } from '@/lib/i18n';

const ICONS = { coa: FileCheck2, sds: ShieldCheck, spec: FileText, origin: Stamp } as const;

/** "Documents & quality": what ships with each batch + a button that opens the quote form pre-filled. No fake downloads. */
export default function DocumentsSection({
  ui,
  lang,
  title,
  text,
  product,
  eyebrow,
  compact = false,
}: {
  ui: UI;
  lang: Locale;
  title: string;
  text?: string;
  product?: string;
  eyebrow?: string;
  compact?: boolean;
}) {
  const q = new URLSearchParams({ type: 'documentation', ...(product ? { product } : {}) }).toString();
  return (
    <div>
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <h2 className={`display ${compact ? 'text-[1.75rem]' : 'text-[clamp(2.1rem,1.4rem+2.4vw,3.5rem)]'}`}>{title}</h2>
      {text ? <p className="mt-4 max-w-2xl text-[var(--color-muted)]">{text}</p> : null}
      <ul className={`mt-8 grid gap-px overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-line)] ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
        {(['coa', 'sds', 'spec', 'origin'] as const).map((k) => {
          const Icon = ICONS[k];
          return (
            <li key={k} className="bg-[var(--color-surface)] p-6">
              <Icon aria-hidden className="size-5 text-[var(--color-accent)]" strokeWidth={1.5} />
              <p className="mt-3 font-semibold">{ui.docs[k]}</p>
              <p className="mt-1.5 text-[0.93rem] text-[var(--color-muted)]">{ui.docs[`${k}Desc` as const]}</p>
            </li>
          );
        })}
      </ul>
      <Link href={`${href('/contact', lang)}?${q}#quote`} className="btn btn-dark mt-8">
        {ui.product.requestSpecSheet}
      </Link>
    </div>
  );
}
