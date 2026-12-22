'use client';

import { useState } from 'react';

/**
 * Category filter for the journal. All articles are in the HTML (crawlable); the filter only
 * hides cards client-side. Without JavaScript every article stays visible.
 */
export default function ArticleFilter({
  categories,
  allLabel,
  label,
  children,
}: {
  categories: { key: string; label: string }[];
  allLabel: string;
  label: string;
  children: React.ReactNode;
}) {
  const [active, setActive] = useState<string>('all');
  return (
    <div data-filter={active}>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {[{ key: 'all', label: allLabel }, ...categories].map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={active === c.key}
            onClick={() => setActive(c.key)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              active === c.key
                ? 'border-[var(--color-brass)] bg-[var(--color-brass)] text-[var(--color-on-brass)]'
                : 'border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-ink)]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <style>{active === 'all' ? '' : `[data-cat]:not([data-cat="${active}"]){display:none}`}</style>
      {children}
    </div>
  );
}
