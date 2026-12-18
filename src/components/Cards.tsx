import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { href, type Locale } from '@/lib/i18n';
import Img from './Img';
import PhotoPlaceholder from './PhotoPlaceholder';

export function ProductCard({
  lang,
  slug,
  name,
  tagline,
  image,
  imageAlt,
  meta,
  cta,
  color,
  family,
  photoNote = '',
  priority = false,
}: {
  lang: Locale;
  slug: string;
  name: string;
  tagline: string;
  image: string | null;
  imageAlt: string;
  meta?: string;
  cta: string;
  color?: string;
  family?: string;
  photoNote?: string;
  priority?: boolean;
}) {
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[var(--color-surface)]">
        {image ? (
          <Img
            src={image}
            alt={imageAlt}
            priority={priority}
            sizes="(min-width: 1280px) 22rem, (min-width: 640px) 33vw, 50vw"
            className="img-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03]"
          />
        ) : (
          <PhotoPlaceholder name={name} note={photoNote} color={color} className="h-full w-full" />
        )}
        {family ? (
          <span className="chip absolute start-3 top-3 !bg-[color-mix(in_srgb,var(--color-surface)_92%,transparent)] !py-1 text-[0.7rem]">{family}</span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <h3 className="flex items-start gap-2 text-[1rem] font-semibold leading-snug text-[var(--color-ink)] sm:text-[1.1rem]">
          {color ? <span aria-hidden className="mt-[0.4em] size-2.5 shrink-0 rounded-full ring-1 ring-black/10" style={{ background: color }} /> : null}
          <Link href={href(`/products/${slug}`, lang)} className="after:absolute after:inset-0">
            {name}
          </Link>
        </h3>
        <p className="mt-2 text-[0.88rem] text-[var(--color-muted)] sm:text-[0.95rem]">{tagline}</p>
        {meta ? <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">{meta}</p> : null}
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-ink)] underline decoration-[var(--color-brass)] underline-offset-4">
          {cta}
          <ArrowUpRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
        </span>
      </div>
    </article>
  );
}

export function ArticleCard({
  lang,
  slug,
  title,
  excerpt,
  image,
  imageAlt,
  category,
  minutes,
  cta,
}: {
  lang: Locale;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  category: string;
  minutes: string;
  cta: string;
}) {
  return (
    <article className="group relative flex flex-col">
      <div className="aspect-[16/9] overflow-hidden rounded-sm bg-[var(--color-tint)]">
        <Img
          src={image}
          alt={imageAlt}
          sizes="(min-width: 1024px) 26rem, (min-width: 768px) 50vw, 100vw"
          className="img-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
        <span>{category}</span>
        <span aria-hidden className="h-px w-5 bg-[var(--color-line)]" />
        <span className="font-semibold normal-case tracking-normal text-[var(--color-muted)]">{minutes}</span>
      </p>
      <h3 className="display mt-3 text-[1.55rem] leading-[1.15]">
        <Link href={href(`/blog/${slug}`, lang)} className="after:absolute after:inset-0">
          {title}
        </Link>
      </h3>
      <p className="mt-3 text-[0.95rem] text-[var(--color-muted)]">{excerpt}</p>
      <span className="mt-4 text-sm font-semibold text-[var(--color-night)] underline decoration-[var(--color-line)] underline-offset-4">
        {cta}
      </span>
    </article>
  );
}
