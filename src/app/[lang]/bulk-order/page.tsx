import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import Fact from '@/components/Fact';
import Img from '@/components/Img';
import CinematicHero from '@/components/CinematicHero';
import JsonLd from '@/components/JsonLd';
import { DefinitionRows, DocumentsList, ProcessTimeline, QuoteSection } from '@/components/Commerce';
import { getContent } from '@/content';
import { LIVE_CATALOG } from '@/content/catalog';
import { PRICE_TABLE } from '@/content/business';
import { href } from '@/lib/i18n';
import { facts, langStaticParams, resolveLang, type LangParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';
import { ORG_ID, graph, webPageSchema } from '@/lib/schema';

const HERO_ALT = {
  en: 'Moroccan black soap in jars and a professional tub, with olives, argan nuts and a kessa glove',
  fr: 'Savon noir marocain en pots et en seau professionnel, avec olives, noix d’argan et gant kessa',
  ar: 'صابون أسود مغربي في برطمانات ودلو مهني مع زيتون وحبات أركان وقفاز الكيس',
  de: 'Marokkanische schwarze Seife in Tiegeln und Profi-Eimer mit Oliven, Arganfrüchten und Kessa-Handschuh',
} as const;

export const generateStaticParams = langStaticParams;

export async function generateMetadata({ params }: LangParams) {
  const lang = await resolveLang(params);
  const p = getContent(lang).pages.bulk;
  return pageMetadata({ lang, path: '/bulk-order', title: p.metaTitle, description: p.metaDescription, image: '/og/bulk-order.jpg', imageAlt: p.heroImageAlt });
}

const H2 = 'display text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)]';

export default async function BulkPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const { ui, pages, products } = getContent(lang);
  const p = pages.bulk;
  const f = facts(lang);
  const service = {
    '@type': 'Service',
    name: p.h1,
    serviceType: 'Wholesale supply of Moroccan black soap',
    provider: { '@id': ORG_ID },
    areaServed: 'Worldwide',
    description: p.metaDescription,
  };

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path: '/bulk-order', name: p.metaTitle, description: p.metaDescription }), service)} />
      <CinematicHero image="/image/about-bulk-sizes.webp" alt={HERO_ALT[lang]} top={<Breadcrumbs lang={lang} items={[{ name: ui.labels.breadcrumbHome, path: '/' }, { name: ui.nav.bulkOrder, path: '/bulk-order' }]} />}>
        <p className="eyebrow">{p.eyebrow}</p>
        <h1 className="display mt-5 text-[clamp(2.5rem,1.5rem+3.4vw,4.75rem)]">{p.h1}</h1>
        <p className="lead mt-6 max-w-xl">{p.lead}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="#quote" className="btn btn-primary">{ui.cta.wholesaleQuote}</a>
          <p className="font-semibold">
            {ui.labels.moq}: {f.bulkMoq}
          </p>
        </div>
      </CinematicHero>

      <section className="container-site pt-24" aria-labelledby="who-h">
        <h2 id="who-h" className={H2}>{p.whoTitle}</h2>
        <ul className="mt-10 grid border-t border-[var(--color-line)] sm:grid-cols-2 lg:grid-cols-4">
          {p.who.map((w) => (
            <li key={w.title} className="border-b border-[var(--color-line)] py-7 sm:pe-8">
              <h3 className="text-[1.1rem] font-semibold">{w.title}</h3>
              <p className="mt-2 text-[0.95rem] text-[var(--color-muted)]">{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-site grid gap-12 pt-24 lg:grid-cols-12" aria-labelledby="formats-h">
        <div className="lg:col-span-7">
          <h2 id="formats-h" className={H2}>{p.formatsTitle}</h2>
          <div className="mt-8 overflow-x-auto" role="region" aria-labelledby="formats-h" tabIndex={0}>
            <table className="table-soap min-w-[34rem]">
              <thead>
                <tr>{p.formatsHead.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
              </thead>
              <tbody>
                {p.formatsRows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    <td>{r[1]}</td>
                    <td>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="aspect-[4/3] self-center overflow-hidden rounded-sm lg:col-span-5">
          <Img src="/image/export-pallet-bulk-soap.webp" alt={p.heroImageAlt} sizes="(min-width: 1024px) 38vw, 100vw" className="img-cover" />
        </div>
      </section>

      <section className="container-site pt-24" aria-labelledby="bulk-products-h">
        <h2 id="bulk-products-h" className={H2}>{p.productsTitle}</h2>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-2 lg:grid-cols-5">
          {LIVE_CATALOG.filter((c) => c.kind === 'product').map((c) => {
            const pc = products.find((x) => x.slug === c.slug)!;
            return (
              <li key={c.slug} className="bg-[var(--color-surface)] p-6">
                <Link href={href(`/products/${c.slug}`, lang)} className="font-semibold underline decoration-[var(--color-line)] underline-offset-4 hover:decoration-current">
                  {pc.name}
                </Link>
                <p className="mt-2 text-[0.9rem] text-[var(--color-muted)]"><Fact value={pc.bulkFormats[0]} lang={lang} fallback={ui.todoPublic} /></p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="container-site pt-24" aria-labelledby="process-h">
        <h2 id="process-h" className={H2}>{p.processTitle}</h2>
        <div className="mt-12">
          <ProcessTimeline steps={p.process} />
        </div>
      </section>

      <section className="container-site grid gap-12 pt-24 lg:grid-cols-2" aria-labelledby="terms-h">
        <div>
          <h2 id="terms-h" className={H2}>{ui.product.commercial}</h2>
          <div className="mt-8">
            <DefinitionRows rows={[...p.terms, { label: ui.labels.samples, value: f.samples }, { label: ui.labels.leadTime, value: f.lead }]} lang={lang} />
          </div>
          <div className="mt-10">
            <h3 className="text-lg font-semibold">{p.pricesTitle}</h3>
            <table className="table-soap mt-4 bg-[var(--color-surface)]">
              <thead>
                <tr>
                  <th scope="col">{pages.home.pricing.headers.quantity}</th>
                  <th scope="col">{pages.home.pricing.headers.price}</th>
                  <th scope="col">{pages.home.pricing.headers.packaging}</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_TABLE.rows.map((t, i) => (
                  <tr key={t.quantity}>
                    <th scope="row"><bdi>{t.quantity}</bdi></th>
                    <td className="font-semibold text-[var(--color-accent)]">{t.price ? <bdi>{t.price}</bdi> : pages.home.pricing.customQuote}</td>
                    <td>{pages.home.pricing.packaging[i]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-sm text-[var(--color-muted)]">{pages.home.pricing.text} {pages.home.pricing.note}</p>
          </div>
        </div>
        <div>
          <h2 className={H2}>{p.documentsTitle}</h2>
          <div className="mt-8">
            <DocumentsList ui={ui} />
          </div>
          <p className="mt-5 text-sm text-[var(--color-muted)]">{f.certificationNote}</p>
        </div>
      </section>

      <QuoteSection
        title={p.formTitle}
        text={p.formText}
        ui={ui}
        lang={lang}
        products={products.filter((x) => x.slug !== 'custom-formulations').map((x) => ({ slug: x.slug, name: x.name }))}
        defaultType="bulk"
        source="/bulk-order"
      />
    </>
  );
}
