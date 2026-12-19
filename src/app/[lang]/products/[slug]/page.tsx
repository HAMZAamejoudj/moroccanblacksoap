import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, MessageCircle, Plus } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import DocumentsSection from '@/components/DocumentsSection';
import Fact from '@/components/Fact';
import Faq from '@/components/Faq';
import Img from '@/components/Img';
import VideoClip from '@/components/VideoClip';
import JsonLd from '@/components/JsonLd';
import PhotoPlaceholder from '@/components/PhotoPlaceholder';
import QuoteForm from '@/components/QuoteForm';
import { ArticleCard, ProductCard } from '@/components/Cards';
import { getContent, getProductContent } from '@/content';
import { COMPANY } from '@/content/business';
import { CATALOG, LIVE_CATALOG, getCatalogItem } from '@/content/catalog';
import { LOCALES, asLocale, href, type Locale } from '@/lib/i18n';
import { facts, readingMinutes } from '@/lib/page';
import { absoluteUrl, pageMetadata } from '@/lib/seo';
import { ORG_ID, graph, webPageSchema } from '@/lib/schema';
import { SITE_URL } from '@/lib/site';

type Params = { params: Promise<{ lang: string; slug: string }> };


export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => CATALOG.map((c) => ({ lang, slug: c.slug })));
}

export async function generateMetadata({ params }: Params) {
  const { lang: l, slug } = await params;
  const lang = asLocale(l);
  const pc = getProductContent(lang, slug);
  const c = getCatalogItem(slug);
  if (!pc || !c) return {};
  const meta = pageMetadata({ lang, path: `/products/${slug}`, title: pc.metaTitle, description: pc.metaDescription, image: `/og/products-${slug}.jpg`, imageAlt: pc.imageAlt });
  return c.status === 'draft' ? { ...meta, robots: { index: false, follow: true } } : meta;
}

function Dashes({ items, lang, fallback }: { items: string[]; lang: Locale; fallback: string }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-[var(--color-accent)]" />
          <span>
            <Fact value={it} lang={lang} fallback={fallback} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function Accordion({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="group border-b border-[var(--color-line)]" open={open}>
      <summary className="flex items-center justify-between gap-6 py-5 text-[1.1rem] font-semibold">
        {title}
        <Plus aria-hidden className="summary-icon size-4 shrink-0 text-[var(--color-accent)]" strokeWidth={1.75} />
      </summary>
      <div className="pb-6 text-[1rem] text-[#2f382d]">{children}</div>
    </details>
  );
}

export default async function ProductPage({ params }: Params) {
  const { lang: l, slug } = await params;
  const lang = asLocale(l);
  const pc = getProductContent(lang, slug);
  const c = getCatalogItem(slug);
  if (!pc || !c) notFound();
  const { ui, pages, products, articles } = getContent(lang);
  const f = facts(lang);
  const isService = c.kind === 'service';
  const path = `/products/${slug}`;
  const url = absoluteUrl(path, lang);
  const images = [c.image, ...c.gallery];

  const entity = isService
    ? {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: pc.name,
        description: pc.intro,
        serviceType: 'Private label cosmetic formulation',
        provider: { '@id': ORG_ID },
        areaServed: 'Worldwide',
        ...(c.image ? { image: `${SITE_URL}${c.image}` } : {}),
      }
    : {
        '@type': 'Product',
        '@id': `${url}#product`,
        name: pc.name,
        description: pc.intro,
        image: images.filter((x): x is string => Boolean(x)).map((i) => `${SITE_URL}${i}`),
        brand: { '@type': 'Brand', name: COMPANY.brand },
        manufacturer: { '@id': ORG_ID },
        ...(c.sku ? { sku: c.sku } : {}),
        category: 'Moroccan black soap',
        countryOfOrigin: { '@type': 'Country', name: 'Morocco' },
        material: c.addition ? `Olive oil soap paste, ${c.addition}` : 'Olive oil soap paste',
        url,
      };

  const related = c.related
    .map((s) => ({ c: getCatalogItem(s), p: products.find((x) => x.slug === s) }))
    .filter((x): x is { c: NonNullable<typeof x.c>; p: NonNullable<typeof x.p> } => Boolean(x.c && x.p && x.c.status === 'live'));
  const relatedArticles = c.articles
    .map((s) => articles.find((a) => a.slug === s && a.status !== 'draft'))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const formProducts = LIVE_CATALOG.map((x) => ({ slug: x.slug, name: products.find((p) => p.slug === x.slug)!.name }));

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path, name: pc.metaTitle, description: pc.metaDescription, type: 'ItemPage' }), entity)} />
      <div className="container-site pt-8">
        <Breadcrumbs
          lang={lang}
          items={[
            { name: ui.labels.breadcrumbHome, path: '/' },
            { name: ui.product.breadcrumb, path: '/products' },
            { name: pc.name, path },
          ]}
        />
      </div>

      {/* Split: gallery left, coloured info panel right */}
      <section className="container-site mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="grid gap-4 lg:col-span-7">
          <div className="aspect-square overflow-hidden rounded-sm bg-[var(--color-surface)]">
            {c.image ? (
              <Img src={c.image} alt={pc.imageAlt} priority sizes="(min-width: 1024px) 55vw, 100vw" className="img-cover" />
            ) : (
              <PhotoPlaceholder name={pc.name} note={ui.product.photoComing} color={c.color} className="h-full w-full" />
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {c.gallery.map((g, i) => (
              <div key={i} className="aspect-[4/3] overflow-hidden rounded-sm">
                {g ? (
                  <Img src={g} alt={pc.galleryAlts[i] ?? pc.name} sizes="(min-width: 1024px) 27vw, 50vw" className="img-cover" />
                ) : (
                  <PhotoPlaceholder name={pc.galleryAlts[i] ?? pc.name} note={ui.product.photoComing} color={c.color} compact className="h-full w-full" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-sm bg-[var(--color-tint)] p-7 md:p-9 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip">
                <span aria-hidden className="size-2.5 rounded-full ring-1 ring-black/10" style={{ background: c.color }} />
                {ui.product.variant}: {ui.families[c.family]}
              </span>
              {pc.tags.map((t) => (
                <span key={t} className="chip !bg-transparent">
                  {t}
                </span>
              ))}
            </div>
            <h1 className="display mt-5 text-[clamp(2.2rem,1.6rem+2.2vw,3.4rem)]">{pc.name}</h1>
            <p className="mt-4 text-[1.05rem] text-[#3a4236]">{pc.intro}</p>
            <h2 className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-muted)]">{ui.product.keyPoints}</h2>
            <ul className="mt-3 space-y-2">
              {pc.keyPoints.map((k) => (
                <li key={k} className="flex gap-2.5 text-[0.98rem]">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-[var(--color-accent)]" strokeWidth={2} />
                  {k}
                </li>
              ))}
            </ul>
            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-[var(--color-ink)]/20 pt-5 text-[0.9rem]">
              <div>
                <dt className="font-semibold">{ui.labels.moq}</dt>
                <dd className="text-[var(--color-muted)]"><Fact value={isService ? (pc.specs[2]?.value ?? '') : (pc.quickFacts?.moq ?? f.bulkMoq)} lang={lang} fallback={ui.todoPublic} /></dd>
              </div>
              <div>
                <dt className="font-semibold">{ui.nav.privateLabel}</dt>
                <dd className="text-[var(--color-muted)]">{pc.quickFacts?.privateLabel ?? pages.home.trust[2].title}</dd>
              </div>
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#quote" className="btn btn-primary">
                {ui.product.stickyQuote}
              </a>
              <a href={COMPANY.whatsapp} rel="noopener" className="btn btn-secondary">
                <MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />
                {ui.cta.whatsapp}
              </a>
            </div>
            <p className="mt-4 text-sm text-[var(--color-muted)]">{f.quoteReply}.</p>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="container-site mt-20 grid gap-10 lg:grid-cols-12" aria-labelledby="specs-h">
        <div className="lg:col-span-4">
          <h2 id="specs-h" className="display text-[clamp(1.9rem,1.4rem+1.6vw,2.6rem)]">
            {ui.product.specs}
          </h2>
          <h3 className="mt-10 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-muted)]">{ui.product.idealFor}</h3>
          <div className="mt-4">
            <Dashes items={pc.idealFor} lang={lang} fallback={ui.todoPublic} />
          </div>
        </div>
        <div className="lg:col-span-8">
          <table className="table-soap bg-[var(--color-surface)]">
            <tbody>
              {pc.specs.map((s) => (
                <tr key={s.label}>
                  <th scope="row" className="w-[38%]">
                    {s.label}
                  </th>
                  <td>
                    <Fact value={s.value} lang={lang} fallback={ui.todoPublic} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* How to use */}
      {pc.usage.length > 0 && (
      <section className="container-site mt-20" aria-labelledby="usage-h">
        <h2 id="usage-h" className="display text-[clamp(1.9rem,1.4rem+1.6vw,2.6rem)]">
          {ui.product.howToUse}
        </h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {pc.usage.map((s, i) => (
            <li key={s} className="border-t border-[var(--color-ink)] pt-5">
              <span className="display text-[1.8rem] text-[var(--color-accent)]">0{i + 1}</span>
              <p className="mt-2 text-[0.98rem]">{s}</p>
            </li>
          ))}
        </ol>
      </section>
      )}

      {/* Silent clip of the paste */}
      {c.video && (
        <section className="container-site mt-20 grid items-center gap-10 lg:grid-cols-12" aria-labelledby="video-h">
          <div className="lg:col-span-5 lg:col-start-2">
            <div className="mx-auto aspect-[9/16] max-w-[22rem] overflow-hidden rounded-sm border border-[var(--color-line)]">
              <VideoClip src={c.video.src} poster={c.video.poster} label={`${pc.name} — ${ui.videos.noAudio}`} />
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 id="video-h" className="display text-[clamp(1.9rem,1.4rem+1.6vw,2.6rem)]">
              {ui.videos.productTitle}
            </h2>
            <p className="lead mt-4">{ui.videos.productText}</p>
            <p className="mt-4 text-[var(--color-muted)]">{ui.videos.clips[slug as keyof typeof ui.videos.clips]}</p>
          </div>
        </section>
      )}

      {/* Documents with the order */}
      <section className="container-site mt-20" aria-label={ui.product.documentsWithOrder}>
        <DocumentsSection ui={ui} lang={lang} title={ui.product.documentsWithOrder} product={slug} compact />
        <p className="mt-4 text-sm text-[var(--color-muted)]">{f.certificationNote}</p>
      </section>

      {/* Details in accordions */}
      <section className="container-site mt-20 grid gap-10 lg:grid-cols-12">
        <h2 className="display text-[clamp(1.9rem,1.4rem+1.6vw,2.6rem)] lg:col-span-4">{ui.product.aboutSoap}</h2>
        <div className="border-t border-[var(--color-line)] lg:col-span-8">
          <Accordion title={pc.name} open>
            <div className="max-w-2xl space-y-4">
              {pc.overview.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </Accordion>
          <Accordion title={ui.product.difference}>
            <p className="max-w-2xl">{pc.difference}</p>
          </Accordion>
          <Accordion title={ui.product.traditional}>
            <p className="max-w-2xl">{pc.traditional}</p>
          </Accordion>
          <Accordion title={ui.product.commercial}>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="mb-3 font-semibold">{ui.product.bulkFormats}</h3>
                <Dashes items={pc.bulkFormats} lang={lang} fallback={ui.todoPublic} />
              </div>
              <div>
                <h3 className="mb-3 font-semibold">{ui.product.retailFormats}</h3>
                <Dashes items={pc.retailFormats} lang={lang} fallback={ui.todoPublic} />
              </div>
              <div className="sm:col-span-2">
                <h3 className="mb-2 font-semibold">{ui.product.privateLabel}</h3>
                <p>{pc.privateLabel}</p>
                <p className="mt-3 text-[var(--color-muted)]">
                  {ui.labels.samples}: {f.samples}. {ui.labels.leadTime}: {f.lead}.
                </p>
              </div>
            </div>
          </Accordion>
          <Accordion title={ui.product.precautions}>
            <Dashes items={pc.precautions} lang={lang} fallback={ui.todoPublic} />
          </Accordion>
          <Accordion title={ui.product.storage}>
            <p className="max-w-2xl">{pc.storage}</p>
          </Accordion>
        </div>
      </section>

      <section className="container-site mt-20 grid gap-10 lg:grid-cols-12" aria-labelledby="pfaq-h">
        <h2 id="pfaq-h" className="display text-[clamp(1.9rem,1.4rem+1.6vw,2.6rem)] lg:col-span-4">
          {ui.labels.faqTitle}
        </h2>
        <div className="lg:col-span-8">
          <Faq items={pc.faq} lang={lang} />
        </div>
      </section>

      {/* Quotation */}
      <section id="quote" className="container-site mt-20 scroll-mt-24" aria-labelledby="quote-h">
        <div className="grid gap-10 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-6 md:p-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="quote-h" className="display text-[2rem]">
              {ui.product.askQuote}
            </h2>
            <p className="mt-4 text-[var(--color-muted)]">{ui.product.askQuoteText}</p>
            <Link href={href('/benefits', lang)} className="link-arrow mt-6">
              {ui.nav.benefits}
              <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <QuoteForm form={ui.form} docs={ui.docs} lang={lang} source={path} products={formProducts} defaultProduct={slug} defaultType={isService ? 'privateLabel' : 'bulk'} />
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="container-site pt-24" aria-labelledby="related-h">
          <h2 id="related-h" className="display text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)]">
            {ui.labels.relatedProducts}
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-8 lg:grid-cols-3">
            {related.map(({ c: rc, p: rp }) => (
              <ProductCard
                key={rc.slug}
                lang={lang}
                slug={rc.slug}
                name={rp.name}
                tagline={rp.tagline}
                image={rc.image}
                imageAlt={rp.imageAlt}
                color={rc.color}
                family={ui.families[rc.family]}
                photoNote={ui.product.photoComing}
                cta={ui.cta.viewProduct}
              />
            ))}
          </div>
        </section>
      ) : null}
      {relatedArticles.length ? (
        <section className="container-site pt-24" aria-labelledby="reading-h">
          <h2 id="reading-h" className="display text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)]">
            {ui.labels.relatedArticles}
          </h2>
          <div className="mt-10 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((a) => (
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
      ) : null}

      {/* Sticky quote bar — mobile only */}
      <div className="sticky-quote-bar fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-line)] bg-[color-mix(in_srgb,var(--color-bg)_94%,transparent)] p-3 backdrop-blur md:hidden">
        <a href="#quote" className="btn btn-primary w-full">
          {ui.product.stickyQuote}
        </a>
      </div>
    </>
  );
}
