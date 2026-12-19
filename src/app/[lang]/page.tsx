import Link from 'next/link';
import { ArrowRight, ClipboardCheck, Droplets, Globe2, Layers, PackageCheck, Ship, Sprout, Tag, Thermometer, Timer, Users } from 'lucide-react';
import Img from '@/components/Img';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import RangeGrid from '@/components/RangeGrid';
import VideoClip from '@/components/VideoClip';
import DocumentsSection from '@/components/DocumentsSection';
import { KessaGloveIcon } from '@/components/Icons';
import { ZelligeDivider, ZelligePattern } from '@/components/Zellige';
import { SectionHead } from '@/components/Section';
import { ArticleCard } from '@/components/Cards';
import { getContent, getProductContent } from '@/content';
import { LIVE_CATALOG } from '@/content/catalog';
import { PRICE_TABLE } from '@/content/business';
import { href } from '@/lib/i18n';
import { facts, langStaticParams, readingMinutes, resolveLang, type LangParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';
import { graph, webPageSchema } from '@/lib/schema';

export const generateStaticParams = langStaticParams;

export async function generateMetadata({ params }: LangParams) {
  const lang = await resolveLang(params);
  const p = getContent(lang).pages.home;
  return pageMetadata({ lang, path: '/', title: p.metaTitle, description: p.metaDescription, image: '/og/home.jpg', imageAlt: p.heroImageAlt });
}

// TODO(HAMZA): new hero photo, 2400 px wide (the hero currently uses your 1024 px eucalyptus texture photo)
const HERO_IMAGE = '/image/texture-eucalyptus-black-soap.webp';
const TRUST_ICONS = [Layers, PackageCheck, Tag, Globe2];
const RITUAL_ICONS = [Thermometer, Timer, Droplets, KessaGloveIcon];
const SOURCING_ICONS = [Sprout, Users, ClipboardCheck, Ship];
const FEATURED_ARTICLES = ['how-to-use-moroccan-black-soap-hammam', 'black-soap-formulations-compared', 'private-label-black-soap-launch-guide'];

export default async function HomePage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const { ui, pages, products, articles } = getContent(lang);
  const p = pages.home;
  const f = facts(lang);
  const featured = FEATURED_ARTICLES.map((s) => articles.find((a) => a.slug === s)!).filter(Boolean);
  const range = LIVE_CATALOG.filter((c) => c.kind === 'product').map((c) => {
    const pc = products.find((x) => x.slug === c.slug)!;
    return { slug: c.slug, name: pc.name, tagline: pc.tagline, image: c.image, imageAlt: pc.imageAlt, color: c.color, family: c.family };
  });

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path: '/', name: p.metaTitle, description: p.metaDescription }))} />

      {/* Hero — short H1, sub-heading, one sharp genuine photograph with a light gradient */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 end-0 hidden w-1/2 text-[var(--color-accent)] lg:block">
          <ZelligePattern opacity={0.08} size={64} />
        </div>
        <div className="container-site relative grid items-center gap-10 pt-10 pb-14 md:pt-14 lg:grid-cols-12 lg:gap-14 lg:pb-20">
          <div className="lg:col-span-6">
            <p className="display text-[1.4rem] italic text-[var(--color-accent)]">{p.eyebrow}</p>
            <h1 className="display mt-4 text-[clamp(2.4rem,1.6rem+2.6vw,4rem)]">{p.h1}</h1>
            <p className="lead mt-6 max-w-xl">{p.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={href('/contact', lang)} className="btn btn-primary">
                {ui.cta.quote}
                <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
              </Link>
              <Link href={href('/products', lang)} className="btn btn-secondary">
                {ui.cta.exploreCollection}
              </Link>
            </div>
          </div>
          <figure className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm lg:aspect-[5/4]">
              <Img src={HERO_IMAGE} alt={p.heroImageAlt} priority sizes="(min-width: 1024px) 50vw, 100vw" className="img-cover" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[rgb(31_42_31/0.45)] to-transparent" />
              <figcaption className="absolute start-4 end-4 bottom-4 text-sm text-white/90">{p.heroCaption}</figcaption>
            </div>
          </figure>
        </div>
      </section>

      {/* Trust bar */}
      <section aria-label={p.trust.map((t) => t.title).join(' · ')} className="border-y border-[var(--color-line)] bg-[var(--color-surface)]">
        <ul className="container-site grid grid-cols-2 md:grid-cols-4 md:divide-x md:divide-[var(--color-line)] rtl:md:divide-x-reverse">
          {p.trust.map((t, i) => {
            const Icon = TRUST_ICONS[i];
            return (
              <li key={t.title} className="flex items-start gap-3 py-5 md:px-6 md:first:ps-0">
                <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-[var(--color-accent)]" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.92rem] font-semibold leading-snug">{t.title}</p>
                  <p className="text-[0.82rem] text-[var(--color-muted)]">{t.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Range with filter chips */}
      <section className="container-site pt-24" aria-labelledby="range-title">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead eyebrow={p.collection.eyebrow} title={p.collection.title} text={p.collection.text} id="range-title" />
          <Link href={href('/products', lang)} className="link-arrow shrink-0">
            {ui.cta.allProducts}
            <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
          </Link>
        </div>
        <div className="mt-10">
          <RangeGrid items={range} lang={lang} labels={ui.families} cta={ui.cta.viewProduct} photoNote={ui.product.photoComing} />
        </div>
        <div className="mt-12 flex flex-col gap-4 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">{ui.families.service}</p>
            <p className="display mt-1 text-[1.6rem]">{products.find((x) => x.slug === 'custom-formulations')!.name}</p>
            <p className="mt-1 text-[0.95rem] text-[var(--color-muted)]">{products.find((x) => x.slug === 'custom-formulations')!.tagline}</p>
          </div>
          <Link href={href('/products/custom-formulations', lang)} className="btn btn-dark shrink-0">
            {ui.cta.viewProduct}
          </Link>
        </div>
      </section>

      {/* Silent clips of the paste (no audio): one section per product */}
      <section className="container-site pt-24" aria-labelledby="videos-title">
        <SectionHead eyebrow={ui.videos.eyebrow} title={ui.videos.title} text={ui.videos.text} id="videos-title" />
      </section>
      {LIVE_CATALOG.filter((c) => c.video).map((c, i) => {
        const pc = getProductContent(lang, c.slug);
        if (!pc) return null;
        const caption = ui.videos.clips[c.slug as keyof typeof ui.videos.clips];
        return (
          <section
            key={c.slug}
            className={`${i === 0 ? 'mt-12' : ''} py-16 ${i % 2 === 0 ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-tint)]'}`}
            aria-labelledby={`video-${c.slug}`}
          >
            <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className={`lg:col-span-5 ${i % 2 === 0 ? 'lg:order-1 lg:col-start-2' : 'lg:order-2'}`}>
                <div className="mx-auto aspect-[9/16] max-w-[22rem] overflow-hidden rounded-sm border border-[var(--color-line)]">
                  <VideoClip src={c.video!.src} poster={c.video!.poster} label={`${pc.name} — ${ui.videos.noAudio}`} />
                </div>
              </div>
              <div className={`lg:col-span-5 ${i % 2 === 0 ? 'lg:order-2' : 'lg:order-1 lg:col-start-2'}`}>
                <p className="eyebrow">{ui.families[c.family]}</p>
                <h3 id={`video-${c.slug}`} className="display mt-2 text-[clamp(1.9rem,1.4rem+1.6vw,2.6rem)]">
                  {pc.name}
                </h3>
                <p className="lead mt-4">{pc.intro}</p>
                <p className="mt-4 text-[var(--color-muted)]">{caption}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href={href(`/products/${c.slug}`, lang)} className="btn btn-secondary">
                    {ui.videos.viewProduct}
                  </Link>
                  <Link href={`${href('/contact', lang)}?product=${c.slug}`} className="btn btn-primary">
                    {ui.cta.quote}
                    <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <ZelligeDivider className="mt-24" />

      {/* Ritual steps with line icons */}
      <section className="bg-[var(--color-tint)] py-24" aria-labelledby="ritual-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center">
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
        <ol className="container-site mt-16 grid gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-8">
          {p.ritual.steps.map((s, i) => {
            const Icon = RITUAL_ICONS[i];
            return (
              <li key={s.title} className="reveal relative border-t border-[var(--color-ink)] pt-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-12 items-center justify-center rounded-full border border-[var(--color-brass)] bg-[var(--color-surface)] text-[var(--color-ink)]">
                    <Icon className="size-6" strokeWidth={1.5} aria-hidden />
                  </span>
                  <span className="display text-[1.6rem] text-[var(--color-accent)]">0{i + 1}</span>
                </div>
                <p className="mt-4 text-[1.08rem] font-semibold">{s.title}</p>
                <p className="mt-2 text-[0.95rem] text-[var(--color-muted)]">{s.text}</p>
              </li>
            );
          })}
        </ol>
        <p className="container-site mt-10 text-sm text-[var(--color-muted)]">{p.ritual.note}</p>
      </section>

      {/* Sourcing timeline */}
      <section className="container-site pt-24" aria-labelledby="sourcing-title">
        <SectionHead eyebrow={p.sourcing.eyebrow} title={p.sourcing.title} text={p.sourcing.text} id="sourcing-title" />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute inset-x-0 top-6 hidden h-px bg-[var(--color-line)] md:block" />
          {p.sourcing.steps.map((s, i) => {
            const Icon = SOURCING_ICONS[i];
            return (
              <li key={s.title} className="reveal relative">
                <span className="relative flex size-12 items-center justify-center rounded-full bg-[var(--color-night)] text-[var(--color-brass)]">
                  <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                </span>
                <p className="mt-5 text-[1.08rem] font-semibold">{s.title}</p>
                <p className="mt-2 text-[0.95rem] text-[var(--color-muted)]">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Bulk supply and private label — two commercial paths */}
      <section className="container-site pt-24" aria-label={`${p.supply.bulk.eyebrow} / ${p.supply.privateLabel.eyebrow}`}>
        <div className="grid gap-px overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-line)] lg:grid-cols-2">
          {[
            { d: p.supply.bulk, img: '/image/bulk-soap-barrel-200l.webp', path: '/bulk-order', moq: f.bulkMoq },
            { d: p.supply.privateLabel, img: '/image/private-label-jars-cropped.webp', path: '/private-label', moq: p.trust[2].title },
          ].map(({ d, img, path, moq }) => (
            <article key={path} className="flex flex-col bg-[var(--color-surface)]">
              <div className="aspect-[16/9] overflow-hidden">
                <Img src={img} alt={d.imageAlt} sizes="(min-width: 1024px) 40vw, 100vw" className="img-cover" />
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <p className="eyebrow">{d.eyebrow}</p>
                <h2 className="display mt-3 text-[2rem]">{d.title}</h2>
                <p className="mt-4 text-[var(--color-muted)]">{d.text}</p>
                <p className="mt-6 text-sm font-bold text-[var(--color-ink)]">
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
                  <Link href={href(path, lang)} className="btn btn-dark">
                    {d.cta}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Wholesale pricing — values unchanged from the live site */}
      <section className="container-site grid gap-12 pt-24 lg:grid-cols-12" aria-labelledby="pricing-title">
        <div className="lg:col-span-7">
          <SectionHead eyebrow={p.pricing.eyebrow} title={p.pricing.title} text={p.pricing.text} id="pricing-title" />
          <div className="mt-8 overflow-x-auto" role="region" aria-labelledby="pricing-title" tabIndex={0}>
            <table className="table-soap min-w-[32rem] bg-[var(--color-surface)]">
              <thead>
                <tr>
                  <th scope="col">{p.pricing.headers.quantity}</th>
                  <th scope="col">{p.pricing.headers.price}</th>
                  <th scope="col">{p.pricing.headers.packaging}</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_TABLE.rows.map((r, i) => (
                  <tr key={r.quantity}>
                    <th scope="row">
                      <bdi>{r.quantity}</bdi>
                    </th>
                    <td className="display text-[1.35rem] text-[var(--color-accent)]">{r.price ? <bdi>{r.price}</bdi> : p.pricing.customQuote}</td>
                    <td>{p.pricing.packaging[i]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-[var(--color-muted)]">{p.pricing.note}</p>
        </div>
        <aside className="self-end rounded-sm bg-[var(--color-night)] p-8 text-[var(--color-bg)] lg:col-span-5">
          <h3 className="display text-[1.8rem] !text-[var(--color-bg)]">{p.pricing.packagingTitle}</h3>
          <ul className="mt-5 space-y-3 text-[0.98rem] text-[#e2dccd]">
            {p.pricing.packagingItems.map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-[0.65em] size-1.5 shrink-0 rotate-45 bg-[var(--color-brass)]" />
                {t}
              </li>
            ))}
          </ul>
          <Link href={href('/bulk-order', lang)} className="btn btn-primary mt-8">
            {ui.cta.wholesaleQuote}
          </Link>
        </aside>
      </section>

      {/* Private label before / after */}
      <section className="container-site pt-24" aria-labelledby="pl-title">
        <SectionHead eyebrow={p.privateLabelShowcase.eyebrow} title={p.privateLabelShowcase.title} text={p.privateLabelShowcase.text} id="pl-title" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            { img: '/image/about-production-fill.webp', alt: p.privateLabelShowcase.beforeAlt, label: p.privateLabelShowcase.before },
            { img: '/image/private-label-jars-alt-cropped.webp', alt: p.privateLabelShowcase.afterAlt, label: p.privateLabelShowcase.after },
          ].map((x, i) => (
            <figure key={x.label} className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-sm">
                <Img src={x.img} alt={x.alt} sizes="(min-width: 768px) 45vw, 100vw" className="img-cover" />
              </div>
              <figcaption className={`chip absolute start-4 top-4 ${i === 1 ? '!border-[var(--color-brass)] !bg-[var(--color-brass)]' : ''}`}>{x.label}</figcaption>
            </figure>
          ))}
        </div>
        <Link href={href('/private-label', lang)} className="btn btn-dark mt-8">
          {ui.cta.startPrivateLabel}
        </Link>
      </section>

      {/* Documents & quality */}
      <section className="container-site pt-24" aria-label={p.documents.title}>
        <DocumentsSection ui={ui} lang={lang} eyebrow={p.documents.eyebrow} title={p.documents.title} text={p.documents.text} />
        <p className="mt-5 max-w-3xl text-sm text-[var(--color-muted)]">{f.certificationNote}</p>
      </section>

      {/* Professional applications */}
      <section className="container-site pt-24" aria-labelledby="applications-title">
        <SectionHead eyebrow={p.applications.eyebrow} title={p.applications.title} id="applications-title" />
        <ul className="mt-12 grid border-t border-[var(--color-line)] sm:grid-cols-2 lg:grid-cols-3">
          {p.applications.items.map((a, i) => (
            <li key={a.title} className="border-b border-[var(--color-line)] py-8 sm:pe-10">
              <p className="text-sm font-semibold text-[var(--color-accent)]">0{i + 1}</p>
              <h3 className="mt-2 text-[1.15rem] font-semibold">{a.title}</h3>
              <p className="mt-2 text-[0.95rem] text-[var(--color-muted)]">{a.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Journal */}
      <section className="container-site pt-24" aria-labelledby="journal-title">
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
      <section className="container-site grid gap-12 pt-24 lg:grid-cols-12" aria-labelledby="home-faq-title">
        <div className="lg:col-span-4">
          <h2 id="home-faq-title" className="display text-[clamp(2rem,1.4rem+2vw,3rem)]">
            {p.faq.title}
          </h2>
          <Link href={href('/faq', lang)} className="link-arrow mt-5">
            {ui.nav.faq}
            <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
          </Link>
        </div>
        <div className="lg:col-span-8">
          <Faq items={p.faq.items} lang={lang} />
        </div>
      </section>

      <CtaBand title={p.finalCta.title} text={p.finalCta.text} primary={{ label: ui.cta.quote, href: href('/contact', lang) }} />
    </>
  );
}
