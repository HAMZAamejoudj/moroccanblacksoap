import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { href, type Locale } from '@/lib/i18n';
import Img from './Img';

export function ProductCard({
  lang,
  slug,
  name,
  tagline,
  image,
  imageAlt,
  meta,
  cta,
  priority = false,
}: {
  lang: Locale;
  slug: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  meta?: string;
  cta: string;
  priority?: boolean;
}) {
  return (
    <article className="group relative flex flex-col">
      <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[var(--color-paper)]">
        <Img
          src={image}
          alt={imageAlt}
          priority={priority}
          sizes="(min-width: 1280px) 22rem, (min-width: 768px) 33vw, 100vw"
          className="img-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-[1rem] font-semibold leading-snug text-[var(--color-ink)] sm:text-[1.15rem]">
          <Link href={href(`/products/${slug}`, lang)} className="after:absolute after:inset-0">
            {name}
          </Link>
        </h3>
        <p className="mt-2 text-[0.88rem] text-[var(--color-muted)] sm:text-[0.95rem]">{tagline}</p>
        {meta ? <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-olive)]">{meta}</p> : null}
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-olive-deep)]">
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
      <div className="aspect-[16/9] overflow-hidden rounded-sm bg-[var(--color-sand)]">
        <Img
          src={image}
          alt={imageAlt}
          sizes="(min-width: 1024px) 26rem, (min-width: 768px) 50vw, 100vw"
          className="img-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-olive)]">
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
      <span className="mt-4 text-sm font-semibold text-[var(--color-olive-deep)] underline decoration-[var(--color-line)] underline-offset-4">
        {cta}
      </span>
    </article>
  );
}
