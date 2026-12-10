import { LOCALES, asLocale, type Locale } from './i18n';
import type { ArticleContent, Block } from '@/content/types';
import { getContent, fill } from '@/content';
import { SUPPLY } from '@/content/business';

export type LangParams = { params: Promise<{ lang: string }> };

export function langStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function resolveLang(params: Promise<{ lang: string }>): Promise<Locale> {
  return asLocale((await params).lang);
}

function blockText(b: Block): string {
  switch (b.t) {
    case 'ul':
    case 'ol':
      return b.items.join(' ');
    case 'table':
      return [...b.head, ...b.rows.flat()].join(' ');
    case 'img':
      return b.caption ?? '';
    case 'note':
      return `${b.title ?? ''} ${b.text}`;
    default:
      return b.text;
  }
}

export function wordCount(a: ArticleContent) {
  return a.body.map(blockText).join(' ').split(/\s+/).filter(Boolean).length;
}

/** ~220 words per minute, rounded up, minimum 2. */
export function readingMinutes(a: ArticleContent) {
  return Math.max(2, Math.ceil(wordCount(a) / 220));
}

/** Localized commercial facts built from business.ts numbers. */
export function facts(lang: Locale) {
  const f = getContent(lang).ui.facts;
  const pl = SUPPLY.privateLabel;
  const g = lang === 'ar' ? 'غ' : 'g';
  const sizes = SUPPLY.retailJars.sizesG.map((s) => (s >= 1000 ? `${s / 1000} kg` : `${s} ${g}`)).join(', ');
  return {
    bulkMoq: fill(f.bulkMoq, { kg: SUPPLY.bulk.moqKg }),
    bulkMoqLong: fill(f.bulkMoqLong, { kg: SUPPLY.bulk.moqKg }),
    plMoq: fill(f.plMoq, { n: pl.readyToBrand.moqPieces }),
    plMoqLong: fill(f.plMoqLong, {
      n: pl.readyToBrand.moqPieces,
      n2: pl.customPackaging.moqPieces,
      from: pl.customFormulation.moqPiecesFrom,
      to: pl.customFormulation.moqPiecesTo,
    }),
    tubs: fill(f.tubs, { sizes: SUPPLY.bulk.tubSizesKg.join(', '), carton: SUPPLY.bulk.cartonKg }),
    jars: fill(f.jars, { sizes }),
    samples: fill(f.samples, { g: SUPPLY.samples.sizeG }),
    lead: fill(f.lead, { days: SUPPLY.leadTimes.standardDays }),
    quoteReply: fill(f.quoteReply, { d: SUPPLY.leadTimes.quoteReplyBusinessDays }),
    docs: f.docs,
    incoterms: f.incoterms,
    certificationNote: f.certificationNote,
  };
}
