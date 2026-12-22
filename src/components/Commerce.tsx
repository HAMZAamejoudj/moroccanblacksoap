import { Inline } from './RichText';
import type { Locale } from '@/lib/i18n';
import type { UI } from '@/content/en/ui';
import QuoteForm from './QuoteForm';

export function ProcessTimeline({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className={`grid gap-8 sm:grid-cols-2 ${steps.length > 5 ? 'lg:grid-cols-6' : 'lg:grid-cols-5'}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="relative border-t border-[var(--color-line-strong)] pt-5">
          <span aria-hidden className="absolute -top-[5px] start-0 size-2.5 rounded-full bg-[var(--color-accent)]" />
          <span className="text-sm font-semibold text-[var(--color-accent)]">0{i + 1}</span>
          <p className="mt-2 font-semibold">{s.title}</p>
          <p className="mt-1.5 text-[0.93rem] text-[var(--color-muted)]">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function DefinitionRows({ rows, lang }: { rows: { label: string; value: string }[]; lang: Locale }) {
  return (
    <dl className="border-t border-[var(--color-line-strong)]">
      {rows.map((r) => (
        <div key={r.label} className="grid gap-1 border-b border-[var(--color-line)] py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
          <dt className="text-sm font-semibold">{r.label}</dt>
          <dd className="text-[0.98rem] text-[#d6d0c5]">
            <Inline text={r.value} lang={lang} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function DocumentsList({ ui }: { ui: UI }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-2">
      {(['coa', 'sds', 'spec', 'origin'] as const).map((k) => (
        <li key={k} className="bg-[var(--color-surface)] p-6">
          <p className="font-semibold">{ui.docs[k]}</p>
          <p className="mt-1.5 text-[0.93rem] text-[var(--color-muted)]">{ui.docs[`${k}Desc` as const]}</p>
        </li>
      ))}
    </ul>
  );
}

export function QuoteSection({
  id = 'quote',
  title,
  text,
  ui,
  lang,
  products,
  defaultType,
  source,
  aside,
}: {
  id?: string;
  title: string;
  text: string;
  ui: UI;
  lang: Locale;
  products: { slug: string; name: string }[];
  defaultType: 'bulk' | 'privateLabel' | 'samples' | 'documentation' | 'other';
  source: string;
  aside?: React.ReactNode;
}) {
  return (
    <section id={id} className="container-site mt-24 scroll-mt-28" aria-labelledby={`${id}-h`}>
      <div className="grid gap-10 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-6 md:p-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id={`${id}-h`} className="display text-[2.1rem]">{title}</h2>
          <p className="mt-4 text-[var(--color-muted)]">{text}</p>
          {aside}
        </div>
        <div className="lg:col-span-8">
          <QuoteForm form={ui.form} docs={ui.docs} lang={lang} source={source} products={products} defaultType={defaultType} />
        </div>
      </div>
    </section>
  );
}
