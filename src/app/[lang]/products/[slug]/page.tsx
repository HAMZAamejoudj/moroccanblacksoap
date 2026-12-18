import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import Faq from '@/components/Faq';
import Img from '@/components/Img';
import InquiryForm from '@/components/InquiryForm';
import JsonLd from '@/components/JsonLd';
import { ArticleCard, ProductCard } from '@/components/Cards';
import { Inline } from '@/components/RichText';
import { getContent, getProductContent } from '@/content';
import { COMPANY } from '@/content/business';
import { CATALOG, getCatalogItem } from '@/content/catalog';
import { LOCALES, asLocale, href } from '@/lib/i18n';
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
  return pageMetadata({ lang, path: `/products/${slug}`, title: pc.metaTitle, description: pc.metaDescription, image: c.image, imageAlt: pc.imageAlt });
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="grid gap-6 border-t border-[var(--color-line)] py-12 lg:grid-cols-12">
      <h2 id={`${id}-h`} className="display text-[1.75rem] lg:col-span-4">{title}</h2>
      <div className="text-[1.02rem] text-[#3b3f34] lg:col-span-8">{children}</div>
    </section>
  );
}

function Rows({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="border-t border-[var(--color-ink)]">
      {rows.map((r) => (
        <div key={r.label} className="grid gap-1 border-b border-[var(--color-line)] py-3.5 sm:grid-cols-[12rem_1fr] sm:gap-6">
          <dt className="text-sm font-semibold text-[var(--color-ink)]">{r.label}</dt>
          <dd className="text-[0.98rem]">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Dashes({ items, lang }: { items: string[]; lang: ReturnType<typeof asLocale> }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it) => (
        <li key={it} className="flex gap-3">
          <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-[var(--color-accent)]" />
          <span>
            <Inline text={it} lang={lang} />
          </span>
        </li>
      ))}
    </ul>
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

  const entity = isService
    ? {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: pc.name,
        description: pc.intro,
        serviceType: 'Private label cosmetic formulation',
        provider: { '@id': ORG_ID },
        areaServed: 'Worldwide',
        image: `${SITE_URL}${c.image}`,
      }
    : {
        '@type': 'Product',
        '@id': `${url}#product`,
        name: pc.name,
        description: pc.overview.join(' '),
        image: [c.image, ...c.gallery].map((i) => `${SITE_URL}${i}`),
        brand: { '@type': 'Brand', name: COMPANY.brand },
        manufacturer: { '@id': ORG_ID },
        category: 'Moroccan black soap',
        countryOfOrigin: { '@type': 'Country', name: 'Morocco' },
        material: c.addition ? `Olive oil soap paste, ${c.addition}` : 'Olive oil soap paste',
        url,
      };

  const quick = isService
    ? [
        { k: ui.labels.moq, v: pc.character[0].value },
        { k: ui.labels.samples, v: pc.character[1].value },
        { k: ui.labels.documents, v: pc.character[3].value },
      ]
    : [
        { k: ui.nav.bulkOrder, v: f.bulkMoq },
        { k: ui.nav.privateLabel, v: f.plMoq },
        { k: ui.labels.formats, v: `${pc.bulkFormats[0]}; ${pc.retailFormats[0]}` },
        { k: ui.labels.samples, v: f.samples },
      ];

  const related = c.related.map((s) => ({ c: getCatalogItem(s)!, p: products.find((x) => x.slug === s)! }));
  const relatedArticles = c.articles.map((s) => articles.find((a) => a.slug === s)).filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path, name: pc.metaTitle, description: pc.metaDescription, type: 'ItemPage' }), entity)} />
      <div className="container-site pt-10">
        <Breadcrumbs
          lang={lang}
          items={[
            { name: ui.labels.breadcrumbHome, path: '/' },
            { name: ui.product.breadcrumb, path: '/products' },
            { name: pc.name, path },
          ]}
        />
      </div>

      {/* Two-column presentation: gallery / commercial summary */}
      <section className="container-site grid gap-10 pt-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="aspect-square overflow-hidden rounded-sm bg-[var(--color-surface)]">
            <Img src={c.image} alt={pc.imageAlt} priority sizes="(min-width: 1024px) 55vw, 100vw" className="img-cover" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {c.gallery.map((g, i) => (
              <div key={g} className="aspect-[4/3] overflow-hidden rounded-sm">
                <Img src={g} alt={pc.galleryAlts[i]} sizes="(min-width: 1024px) 27vw, 50vw" className="img-cover" />
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">{isService ? ui.labels.service : ui.nav.products}</p>
            <h1 className="display mt-4 text-[clamp(2.3rem,1.6rem+2.4vw,3.6rem)]">{pc.name}</h1>
            <p className="lead mt-5">{pc.intro}</p>
            <h2 className="mt-9 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-muted)]">{ui.product.quickFacts}</h2>
            <dl className="mt-3 border-t border-[var(--color-ink)]">
              {quick.map((q) => (
                <div key={q.k} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-[var(--color-line)] py-3 text-[0.95rem]">
                  <dt className="font-semibold">{q.k}</dt>
                  <dd className="text-[var(--color-muted)]">{q.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="btn btn-primary">
                {ui.cta.quote}
              </a>
              <a href={COMPANY.whatsapp} rel="noopener" className="btn btn-secondary">
                <MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />
                {ui.cta.whatsapp}
              </a>
            </div>
            <p className="mt-5 text-sm text-[var(--color-muted)]">{f.quoteReply}.</p>
          </div>
        </div>
      </section>

      {/* Structured editorial sections — all content in the HTML */}
      <div className="container-site mt-20">
        <Section id="overview" title={pc.name}>
          <div className="max-w-2xl space-y-4">
            {pc.overview.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </Section>
        <Section id="composition" title={isService ? ui.product.service : ui.product.composition}>
          <Rows rows={pc.identity} />
        </Section>
        <Section id="character" title={isService ? ui.product.commercial : ui.product.character}>
          <Rows rows={pc.character} />
        </Section>
        <Section id="difference" title={ui.product.difference}>
          <p className="max-w-2xl">{pc.difference}</p>
        </Section>
        <Section id="traditional" title={ui.product.traditional}>
          <p className="max-w-2xl">{pc.traditional}</p>
        </Section>
        <Section id="applications" title={ui.product.applications}>
          <Dashes items={pc.applications} lang={lang} />
        </Section>
        <Section id="usage" title={ui.product.howToUse}>
          <ol className="space-y-4">
            {pc.usage.map((s, i) => (
              <li key={s} className="grid grid-cols-[2.5rem_1fr] gap-2">
                <span className="display text-[1.5rem] leading-none text-[var(--color-accent)]">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </Section>
        <Section id="precautions" title={ui.product.precautions}>
          <Dashes items={pc.precautions} lang={lang} />
        </Section>
        <Section id="supply" title={ui.product.commercial}>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="mb-3 font-semibold">{ui.product.bulkFormats}</h3>
              <Dashes items={pc.bulkFormats} lang={lang} />
            </div>
            <div>
              <h3 className="mb-3 font-semibold">{ui.product.retailFormats}</h3>
              <Dashes items={pc.retailFormats} lang={lang} />
            </div>
            <div className="sm:col-span-2">
              <h3 className="mb-2 font-semibold">{ui.product.privateLabel}</h3>
              <p>
                <Inline text={pc.privateLabel} lang={lang} />
              </p>
            </div>
          </div>
          <dl className="mt-8 border-t border-[var(--color-ink)] text-[0.98rem]">
            {[
              [ui.labels.moq, isService ? pc.character[0].value : `${f.bulkMoqLong} ${f.plMoqLong}`],
              [ui.labels.samples, f.samples],
              [ui.labels.leadTime, isService ? pc.character[2].value : f.lead],
              [ui.product.documentation, f.docs],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-[var(--color-line)] py-3.5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="text-sm font-semibold">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-[var(--color-muted)]">{f.certificationNote}</p>
        </Section>
        <Section id="storage" title={ui.product.storage}>
          <p className="max-w-2xl">{pc.storage}</p>
        </Section>
        <Section id="faq" title={ui.labels.faqTitle}>
          <Faq items={pc.faq} lang={lang} />
        </Section>
      </div>

      {/* Quotation */}
      <section id="quote" className="container-site mt-16 scroll-mt-28" aria-labelledby="quote-h">
        <div className="grid gap-10 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-6 md:p-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="quote-h" className="display text-[2rem]">{ui.product.askQuote}</h2>
            <p className="mt-4 text-[var(--color-muted)]">{ui.product.askQuoteText}</p>
            <Link href={href('/benefits', lang)} className="link-arrow mt-6">
              {ui.nav.benefits}
              <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <InquiryForm
              form={ui.form}
              docs={ui.docs}
              lang={lang}
              source={path}
              products={products.map((x) => ({ slug: x.slug, name: x.name }))}
              defaultProduct={slug}
              defaultType={isService ? 'privateLabel' : 'bulk'}
            />
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="container-site pt-24" aria-labelledby="related-h">
        <h2 id="related-h" className="display text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)]">{ui.labels.relatedProducts}</h2>
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map(({ c: rc, p: rp }) => (
            <ProductCard key={rc.slug} lang={lang} slug={rc.slug} name={rp.name} tagline={rp.tagline} image={rc.image} imageAlt={rp.imageAlt} cta={ui.cta.viewProduct} />
          ))}
        </div>
      </section>
      {relatedArticles.length ? (
        <section className="container-site pt-24" aria-labelledby="reading-h">
          <h2 id="reading-h" className="display text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)]">{ui.labels.relatedArticles}</h2>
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
    </>
  );
}
