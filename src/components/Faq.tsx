import { Plus } from 'lucide-react';
import type { QA } from '@/content/types';
import type { Locale } from '@/lib/i18n';
import { Inline } from './RichText';

/** Native <details> accordion: answers stay in the HTML (crawlable) and work without JavaScript. */
export default function Faq({ items, lang }: { items: QA[]; lang: Locale }) {
  return (
    <div className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
      {items.map((it) => (
        <details key={it.q} className="group py-1">
          <summary className="flex items-start justify-between gap-6 py-4 text-[1.05rem] font-semibold text-[var(--color-ink)]">
            <span>{it.q}</span>
            <Plus aria-hidden className="summary-icon mt-1 size-4 shrink-0 text-[var(--color-accent)]" strokeWidth={1.75} />
          </summary>
          <p className="max-w-3xl pb-5 pe-10 text-[var(--color-muted)]">
            <Inline text={it.a} lang={lang} />
          </p>
        </details>
      ))}
    </div>
  );
}
