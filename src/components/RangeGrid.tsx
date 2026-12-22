'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { ProductCard } from './Cards';

export type RangeItem = {
  slug: string;
  name: string;
  tagline: string;
  image: string | null;
  imageAlt: string;
  color: string;
  family: 'classic' | 'scented' | 'enriched' | 'sabounia' | 'botanical' | 'service';
};

/**
 * Range grid with filter chips (Classic / Scented / Enriched / Sabounia / Botanicals). All cards are in the HTML; the filter only
 * hides cards on the client, so crawlers and no-JS visitors see the whole range.
 */
export default function RangeGrid({
  items,
  lang,
  labels,
  cta,
  photoNote,
  priorityCount = 0,
}: {
  items: RangeItem[];
  lang: Locale;
  labels: { all: string; classic: string; scented: string; enriched: string; sabounia: string; botanical: string; service: string };
  cta: string;
  photoNote: string;
  priorityCount?: number;
}) {
  const [active, setActive] = useState<'all' | 'classic' | 'scented' | 'enriched' | 'sabounia' | 'botanical'>('all');
  const chips = (['all', 'classic', 'scented', 'enriched', 'sabounia', 'botanical'] as const).map((k) => ({
    k,
    label: labels[k],
    count: k === 'all' ? items.length : items.filter((i) => i.family === k).length,
  }));
  return (
    <div>
      <div role="group" aria-label={labels.all} className="flex flex-wrap gap-2">
        {chips.map((c) => (
          <button
            key={c.k}
            type="button"
            aria-pressed={active === c.k}
            onClick={() => setActive(c.k)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              active === c.k
                ? 'border-[var(--color-brass)] bg-[var(--color-brass)] text-[var(--color-on-brass)]'
                : 'border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-ink)]'
            }`}
          >
            {c.label} <span className="ms-1 opacity-75">{c.count}</span>
          </button>
        ))}
      </div>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-8 lg:grid-cols-3 xl:grid-cols-5 xl:gap-x-6">
        {items.map((it, i) => (
          <div key={it.slug} hidden={active !== 'all' && it.family !== active} className="reveal">
            <ProductCard
              lang={lang}
              slug={it.slug}
              name={it.name}
              tagline={it.tagline}
              image={it.image}
              imageAlt={it.imageAlt}
              color={it.color}
              family={labels[it.family]}
              photoNote={photoNote}
              cta={cta}
              priority={i < priorityCount}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
