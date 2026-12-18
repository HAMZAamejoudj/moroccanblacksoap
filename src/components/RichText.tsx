import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { href, type Locale } from '@/lib/i18n';
import type { Block } from '@/content/types';
import Img from './Img';
import { isTodo, SHOW_TODOS } from '@/lib/todo';

/** Inline markup: **bold** and [text](/path). Internal paths get the locale prefix. */
export function Inline({ text, lang }: { text: string; lang: Locale }) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(<Fragment key={i++}>{text.slice(last, m.index)}</Fragment>);
    if (m[1]) out.push(<strong key={i++}>{m[1]}</strong>);
    else {
      const target = m[3];
      const external = /^https?:/.test(target);
      out.push(
        external ? (
          <a key={i++} href={target} rel="noopener" target="_blank">
            {m[2]}
          </a>
        ) : (
          <Link key={i++} href={href(target, lang)}>
            {m[2]}
          </Link>
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(<Fragment key={i++}>{text.slice(last)}</Fragment>);
  return <>{out}</>;
}

export function Blocks({ blocks, lang, todoFallback = '' }: { blocks: Block[]; lang: Locale; todoFallback?: string }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'p':
            if (isTodo(b.text)) return SHOW_TODOS ? <p key={i}><span className="todo-chip">{b.text}</span></p> : todoFallback ? <p key={i} className="italic text-[var(--color-muted)]">{todoFallback}</p> : null;
            return (
              <p key={i}>
                <Inline text={b.text} lang={lang} />
              </p>
            );
          case 'h2':
            return (
              <h2 key={i} id={b.id}>
                {b.text}
              </h2>
            );
          case 'h3':
            return <h3 key={i}>{b.text}</h3>;
          case 'ul':
          case 'ol': {
            const Tag = b.t;
            return (
              <Tag key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline text={it} lang={lang} />
                  </li>
                ))}
              </Tag>
            );
          }
          case 'table':
            return (
              <div key={i} className="not-prose -mx-1 overflow-x-auto" role="region" aria-label={b.caption ?? b.head.join(', ')} tabIndex={0}>
                <table className="table-soap min-w-[32rem]">
                  {b.caption ? <caption className="mb-2 text-start text-sm text-[var(--color-muted)]">{b.caption}</caption> : null}
                  <thead>
                    <tr>
                      {b.head.map((h, j) => (
                        <th key={j} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row">
                              <Inline text={cell} lang={lang} />
                            </th>
                          ) : (
                            <td key={c}>
                              <Inline text={cell} lang={lang} />
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'note':
            if (isTodo(b.text) && !SHOW_TODOS) return null;
            return (
              <aside key={i} className="border-s-2 border-[var(--color-accent)] bg-[var(--color-surface)] px-5 py-4 text-[0.98rem]">
                {b.title ? <p className="mb-1 font-bold text-[var(--color-ink)]">{b.title}</p> : null}
                <p>
                  <Inline text={b.text} lang={lang} />
                </p>
              </aside>
            );
          case 'img':
            return (
              <figure key={i}>
                <Img src={b.src} alt={b.alt} className="w-full rounded-sm" sizes="(min-width: 1024px) 42rem, 100vw" />
                {b.caption ? <figcaption className="mt-2 text-sm text-[var(--color-muted)]">{b.caption}</figcaption> : null}
              </figure>
            );
          default:
            return null;
        }
      })}
    </>
  );
}
