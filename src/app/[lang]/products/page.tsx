import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { ProductCard } from '@/components/Cards';
import { PageHero } from '@/components/Section';
import { Inline } from '@/components/RichText';
import { getContent } from '@/content';
import { CATALOG } from '@/content/catalog';
import { href } from '@/lib/i18n';
import { facts, langStaticParams, resolveLang, type LangParams } from '@/lib/page';
import { absoluteUrl, pageMetadata } from '@/lib/seo';
import { graph, webPageSchema } from '@/lib/schema';

export const generateStaticParams = langStaticParams;

export async function generateMetadata({ params }: LangParams) {
  const lang = await resolveLang(params);
  const p = getContent(lang).pages.products;
  return pageMetadata({ lang, path: '/products', title: p.metaTitle, description: p.metaDescription, image: '/image/about-range.webp' });
}

export default async function ProductsPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const { ui, pages, products } = getContent(lang);
  const p = pages.products;
  const f = facts(lang);

  const itemList = {
    '@type': 'ItemList',
    name: p.title,
    itemListElement: CATALOG.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absoluteUrl(`/products/${c.slug}`, lang),
      name: products.find((x) => x.slug === c.slug)!.name,
    })),
  };

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path: '/products', name: p.metaTitle, description: p.metaDescription, type: 'CollectionPage' }), itemList)} />
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.lead}>
        <Breadcrumbs lang={lang} items={[{ name: ui.labels.breadcrumbHome, path: '/' }, { name: ui.nav.products, path: '/products' }]} />
      </PageHero>

      <section className="container-site pt-6">
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3">
          {CATALOG.filter((c) => c.kind === 'product').map((c, i) => {
            const pc = products.find((x) => x.slug === c.slug)!;
            return (
              <ProductCard key={c.slug} lang={lang} slug={c.slug} name={pc.name} tagline={pc.tagline} image={c.image} imageAlt={pc.imageAlt} cta={ui.cta.viewProduct} priority={i < 3} />
            );
          })}
          {(() => {
            const c = CATALOG.find((x) => x.kind === 'service')!;
            const pc = products.find((x) => x.slug === c.slug)!;
            return (
              <ProductCard lang={lang} slug={c.slug} name={pc.name} tagline={pc.tagline} image={c.image} imageAlt={pc.imageAlt} meta={ui.labels.service} cta={ui.cta.viewProduct} />
            );
          })()}
        </div>
      </section>

      <section className="container-site pt-28" aria-labelledby="compare-title">
        <h2 id="compare-title" className="display text-[clamp(2rem,1.4rem+2vw,3rem)]">{p.compareTitle}</h2>
        <div className="mt-10 overflow-x-auto" role="region" aria-labelledby="compare-title" tabIndex={0}>
          <table className="table-soap min-w-[40rem]">
            <thead>
              <tr>
                {p.compareHead.map((h) => (
                  <th key={h} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {p.compareRows.map((row, i) => (
                <tr key={row[0]}>
                  <th scope="row">
                    <Link href={href(`/products/${CATALOG[i].slug}`, lang)} className="underline decoration-[var(--color-line)] underline-offset-4 hover:decoration-current">
                      {row[0]}
                    </Link>
                  </th>
                  {row.slice(1).map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="container-site grid gap-12 pt-24 lg:grid-cols-2" aria-labelledby="supply-title">
        <div>
          <h2 id="supply-title" className="display text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)]">{p.supplyTitle}</h2>
          <dl className="mt-8 border-t border-[var(--color-ink)]">
            {[
              [ui.nav.bulkOrder, `${f.bulkMoqLong} ${f.tubs}.`],
              [ui.nav.privateLabel, f.plMoqLong],
              [ui.labels.samples, f.samples],
              [ui.labels.leadTime, f.lead],
              [ui.labels.documents, f.docs],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-2 border-b border-[var(--color-line)] py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">{k}</dt>
                <dd className="text-[0.98rem]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="self-end rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-8 md:p-10">
          <h2 className="display text-[1.9rem]">{p.serviceTitle}</h2>
          <p className="mt-4 text-[var(--color-muted)]">
            <Inline text={p.serviceText} lang={lang} />
          </p>
          <Link href={href('/products/custom-formulations', lang)} className="link-arrow mt-6">
            {products.find((x) => x.slug === 'custom-formulations')!.name}
            <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
          </Link>
        </div>
      </section>

      <CtaBand title={pages.home.finalCta.title} text={pages.home.finalCta.text} primary={{ label: ui.cta.wholesaleQuote, href: href('/contact', lang) }} />
    </>
  );
}
