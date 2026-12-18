import Link from 'next/link';
import { ArrowRight, FileCheck2, Globe2, Layers, PackageCheck, Tag } from 'lucide-react';
import Img from '@/components/Img';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { SectionHead } from '@/components/Section';
import { ArticleCard, ProductCard } from '@/components/Cards';
import { getContent } from '@/content';
import { CATALOG } from '@/content/catalog';
import { href } from '@/lib/i18n';
import { facts, langStaticParams, readingMinutes, resolveLang, type LangParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';
import { graph, webPageSchema } from '@/lib/schema';

export const generateStaticParams = langStaticParams;

export async function generateMetadata({ params }: LangParams) {
  const lang = await resolveLang(params);
  const p = getContent(lang).pages.home;
  return pageMetadata({ lang, path: '/', title: p.metaTitle, description: p.metaDescription, image: '/image/home-beldi-soap-jar.webp', imageAlt: p.heroImageAlt });
}

const TRUST_ICONS = [Globe2, Layers, Tag, FileCheck2, PackageCheck];
const FEATURED_ARTICLES = ['how-to-use-moroccan-black-soap-hammam', 'black-soap-formulations-compared', 'private-label-black-soap-launch-guide'];

export default async function HomePage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const { ui, pages, products, articles } = getContent(lang);
  const p = pages.home;
  const f = facts(lang);
  const featured = FEATURED_ARTICLES.map((s) => articles.find((a) => a.slug === s)!).filter(Boolean);

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path: '/', name: p.metaTitle, description: p.metaDescription }))} />

      {/* Hero — editorial split, left-aligned type, one authentic photograph */}
      <section className="container-site grid items-center gap-10 pt-10 pb-16 md:pt-14 lg:grid-cols-12 lg:gap-14 lg:pb-24">
        <div className="lg:col-span-6">
          <p className="display text-[1.35rem] italic text-[var(--color-accent)]">{p.eyebrow}</p>
          <h1 className="display mt-5 text-[clamp(2.4rem,1.7rem+2.4vw,3.9rem)]">{p.h1}</h1>
          <p className="lead mt-7 max-w-xl">{p.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={href('/products', lang)} className="btn btn-primary">
              {ui.cta.exploreCollection}
              <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
            </Link>
            <Link href={href('/contact', lang)} className="btn btn-secondary">
              {ui.cta.wholesaleQuote}
            </Link>
          </div>
        </div>
        <figure className="relative lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden rounded-sm lg:aspect-[5/4]">
            <Img src="/image/home-beldi-soap-jar.webp" alt={p.heroImageAlt} priority sizes="(min-width: 1024px) 55vw, 100vw" className="img-cover" />
          </div>
          <figcaption className="mt-3 text-sm text-[var(--color-muted)]">{p.heroCaption}</figcaption>
        </figure>
      </section>

      {/* Compact trust strip */}
      <section aria-label={p.trust.map((t) => t.title).join(', ')} className="border-y border-[var(--color-line)] bg-[var(--color-surface)]">
        <ul className="container-site grid grid-cols-2 divide-[var(--color-line)] md:grid-cols-5 md:divide-x rtl:md:divide-x-reverse">
          {p.trust.map((t, i) => {
            const Icon = TRUST_ICONS[i];
            return (
              <li key={t.title} className="flex items-start gap-3 py-6 md:px-5 md:first:ps-0">
                <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-[var(--color-accent)]" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.9rem] font-semibold leading-snug">{t.title}</p>
                  <p className="text-[0.85rem] text-[var(--color-muted)]">{t.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Collection */}
      <section className="container-site pt-24" aria-labelledby="collection-title">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead eyebrow={p.collection.eyebrow} title={p.collection.title} text={p.collection.text} id="collection-title" />
          <Link href={href('/products', lang)} className="link-arrow shrink-0">
            {ui.cta.allProducts}
            <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
          </Link>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3">
          {CATALOG.map((c) => {
            const pc = products.find((x) => x.slug === c.slug)!;
            return (
              <ProductCard
                key={c.slug}
                lang={lang}
                slug={c.slug}
                name={pc.name}
                tagline={pc.tagline}
                image={c.image}
                imageAlt={pc.imageAlt}
                meta={c.kind === 'service' ? ui.labels.service : undefined}
                cta={ui.cta.viewProduct}
              />
            );
          })}
        </div>
      </section>

      {/* The hammam ritual — full-width photograph + horizontal timeline */}
      <section className="mt-28 bg-[var(--color-tint)] py-24" aria-labelledby="ritual-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead eyebrow={p.ritual.eyebrow} title={p.ritual.title} text={p.ritual.text} id="ritual-title" />
            <Link href={href('/blog/how-to-use-moroccan-black-soap-hammam', lang)} className="link-arrow mt-8">
              {p.ritual.link}
              <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
            </Link>
          </div>
          <div className="aspect-[16/10] overflow-hidden rounded-sm lg:col-span-7">
            <Img src="/image/home-hammam-treatment.webp" alt={p.ritual.imageAlt} sizes="(min-width: 1024px) 50vw, 100vw" className="img-cover" />
          </div>
        </div>
        <ol className="container-site mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
          {p.ritual.steps.map((s, i) => (
            <li key={s.title} className="border-t border-[var(--color-ink)] pt-6">
              <span className="display block text-[2.6rem] leading-none text-[var(--color-accent)]">0{i + 1}</span>
              <p className="mt-4 text-[1.1rem] font-semibold">{s.title}</p>
              <p className="mt-2 text-[0.95rem] text-[var(--color-muted)]">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="container-site mt-10 text-sm text-[var(--color-muted)]">{p.ritual.note}</p>
      </section>

      {/* Expertise — typography-led */}
      <section className="container-site grid gap-14 pt-28 lg:grid-cols-12" aria-labelledby="expertise-title">
        <div className="lg:col-span-7">
          <SectionHead eyebrow={p.expertise.eyebrow} title={p.expertise.title} id="expertise-title" />
          <div className="mt-8 max-w-2xl space-y-5 text-[1.05rem] text-[#3b3f34]">
            {p.expertise.paragraphs.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <Link href={href('/blog/what-is-moroccan-black-soap', lang)} className="link-arrow mt-8">
            {p.expertise.link}
            <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
          </Link>
        </div>
        <dl className="self-end border-t border-[var(--color-ink)] lg:col-span-5">
          {p.expertise.facts.map((x) => (
            <div key={x.label} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-[var(--color-line)] py-4">
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">{x.label}</dt>
              <dd className="text-[0.98rem]">{x.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Bulk supply and private label — two distinct commercial paths */}
      <section className="container-site pt-28" aria-label={`${p.supply.bulk.eyebrow} / ${p.supply.privateLabel.eyebrow}`}>
        <div className="grid gap-px overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-line)] lg:grid-cols-2">
          {[
            { d: p.supply.bulk, img: '/image/bulk-soap-barrel-200l.webp', path: '/bulk-order', moq: f.bulkMoq },
            { d: p.supply.privateLabel, img: '/image/private-label-jars-cropped.webp', path: '/private-label', moq: f.plMoq },
          ].map(({ d, img, path, moq }) => (
            <article key={path} className="flex flex-col bg-[var(--color-surface)]">
              <div className="aspect-[16/9] overflow-hidden">
                <Img src={img} alt={d.imageAlt} sizes="(min-width: 1024px) 40vw, 100vw" className="img-cover" />
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <p className="eyebrow">{d.eyebrow}</p>
                <h2 className="display mt-3 text-[2rem]">{d.title}</h2>
                <p className="mt-4 text-[var(--color-muted)]">{d.text}</p>
                <p className="mt-6 text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-night)]">
                  {ui.labels.moq}: {moq}
                </p>
                <ul className="mt-4 space-y-2 text-[0.95rem]">
                  {d.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-[var(--color-accent)]" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Link href={href(path, lang)} className="btn btn-primary">
                    {d.cta}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Professional applications */}
      <section className="container-site pt-28" aria-labelledby="applications-title">
        <SectionHead eyebrow={p.applications.eyebrow} title={p.applications.title} id="applications-title" />
        <ul className="mt-12 grid border-t border-[var(--color-line)] sm:grid-cols-2 lg:grid-cols-3">
          {p.applications.items.map((a, i) => (
            <li key={a.title} className="border-b border-[var(--color-line)] py-8 sm:pe-10">
              <p className="text-sm font-semibold text-[var(--color-accent)]">0{i + 1}</p>
              <h3 className="mt-2 text-[1.2rem] font-semibold">{a.title}</h3>
              <p className="mt-2 text-[0.95rem] text-[var(--color-muted)]">{a.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Quality and documentation */}
      <section className="container-site grid items-center gap-12 pt-28 lg:grid-cols-12" aria-labelledby="quality-title">
        <div className="aspect-[4/3] overflow-hidden rounded-sm lg:col-span-5">
          <Img src="/image/about-production-fill.webp" alt={p.quality.imageAlt} sizes="(min-width: 1024px) 40vw, 100vw" className="img-cover" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHead eyebrow={p.quality.eyebrow} title={p.quality.title} text={p.quality.text} id="quality-title" />
          <ul className="mt-8 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
            {(['coa', 'sds', 'spec', 'origin'] as const).map((k) => (
              <li key={k} className="py-4">
                <p className="font-semibold">{ui.docs[k]}</p>
                <p className="text-[0.93rem] text-[var(--color-muted)]">{ui.docs[`${k}Desc` as const]}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-[var(--color-muted)]">{f.certificationNote}</p>
          <Link href={href('/blog/black-soap-quality-documentation-guide', lang)} className="link-arrow mt-6">
            {p.quality.link}
            <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
          </Link>
        </div>
      </section>

      {/* Journal */}
      <section className="container-site pt-28" aria-labelledby="journal-title">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead eyebrow={p.journal.eyebrow} title={p.journal.title} id="journal-title" />
          <Link href={href('/blog', lang)} className="link-arrow shrink-0">
            {ui.cta.allArticles}
            <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
          </Link>
        </div>
        <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((a) => (
            <ArticleCard
              key={a.slug}
              lang={lang}
              slug={a.slug}
              title={a.title}
              excerpt={a.excerpt}
              image={a.image}
              imageAlt={a.imageAlt}
              category={pages.blog.categories[a.category]}
              minutes={ui.labels.minRead.replace('{n}', String(readingMinutes(a)))}
              cta={ui.cta.readArticle}
            />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-site grid gap-12 pt-28 lg:grid-cols-12" aria-labelledby="home-faq-title">
        <div className="lg:col-span-4">
          <h2 id="home-faq-title" className="display text-[clamp(2rem,1.4rem+2vw,3rem)]">{p.faq.title}</h2>
          <p className="mt-5 text-[var(--color-muted)]">
            <Link href={href('/faq', lang)} className="link-arrow">
              {ui.nav.faq}
              <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
            </Link>
          </p>
        </div>
        <div className="lg:col-span-8">
          <Faq items={p.faq.items} lang={lang} />
        </div>
      </section>

      <CtaBand title={p.finalCta.title} text={p.finalCta.text} primary={{ label: ui.cta.wholesaleQuote, href: href('/contact', lang) }} />
    </>
  );
}
