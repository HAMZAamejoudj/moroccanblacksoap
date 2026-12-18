import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import Img from '@/components/Img';
import JsonLd from '@/components/JsonLd';
import { DefinitionRows, DocumentsList, ProcessTimeline, QuoteSection } from '@/components/Commerce';
import { ProductCard } from '@/components/Cards';
import { getContent } from '@/content';
import { LIVE_CATALOG } from '@/content/catalog';
import { href } from '@/lib/i18n';
import { facts, langStaticParams, resolveLang, type LangParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';
import { ORG_ID, graph, webPageSchema } from '@/lib/schema';

export const generateStaticParams = langStaticParams;

export async function generateMetadata({ params }: LangParams) {
  const lang = await resolveLang(params);
  const p = getContent(lang).pages.privateLabel;
  return pageMetadata({ lang, path: '/private-label', title: p.metaTitle, description: p.metaDescription, image: '/og/private-label.jpg', imageAlt: p.heroImageAlt });
}

const H2 = 'display text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)]';

export default async function PrivateLabelPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const { ui, pages, products } = getContent(lang);
  const p = pages.privateLabel;
  const f = facts(lang);
  const service = {
    '@type': 'Service',
    name: p.h1,
    serviceType: 'Private label Moroccan black soap',
    provider: { '@id': ORG_ID },
    areaServed: 'Worldwide',
    description: p.metaDescription,
  };

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path: '/private-label', name: p.metaTitle, description: p.metaDescription }), service)} />

      <section className="container-site pt-10">
        <Breadcrumbs lang={lang} items={[{ name: ui.labels.breadcrumbHome, path: '/' }, { name: ui.nav.privateLabel, path: '/private-label' }]} />
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow">{p.eyebrow}</p>
            <h1 className="display mt-5 text-[clamp(2.3rem,1.5rem+3vw,4rem)]">{p.h1}</h1>
            <p className="lead mt-6">{p.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="btn btn-primary">{ui.cta.startPrivateLabel}</a>
              <Link href={href('/contact', lang)} className="btn btn-secondary">{ui.cta.samples}</Link>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-sm">
              <Img src="/image/private-label-jars-alt-cropped.webp" alt={p.heroImageAlt} priority sizes="(min-width: 1024px) 48vw, 100vw" className="img-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Three supply levels — each with its own MOQ */}
      <section className="container-site pt-24" aria-labelledby="levels-h">
        <h2 id="levels-h" className={H2}>{p.levelsTitle}</h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-line)] lg:grid-cols-3">
          {p.levels.map((lv, i) => (
            <article key={lv.name} className={`flex flex-col p-8 md:p-10 ${i === 0 ? 'bg-[var(--color-surface)]' : 'bg-[var(--color-bg)]'}`}>
              <p className="text-sm font-semibold text-[var(--color-accent)]">0{i + 1}</p>
              <h3 className="display mt-3 text-[1.9rem]">{lv.name}</h3>
              <p className="mt-3 text-sm font-bold uppercase tracking-[0.12em] text-[var(--color-night)]">{lv.moq}</p>
              <p className="mt-4 text-[var(--color-muted)]">{lv.text}</p>
              <ul className="mt-6 space-y-2 text-[0.95rem]">
                {lv.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-[var(--color-accent)]" />
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-5 max-w-3xl text-sm text-[var(--color-muted)]">{f.plMoqLong}</p>
      </section>

      <section className="container-site pt-24" aria-labelledby="pl-form-h">
        <h2 id="pl-form-h" className={H2}>{p.formulationsTitle}</h2>
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {LIVE_CATALOG.map((c) => {
            const pc = products.find((x) => x.slug === c.slug)!;
            return (
              <ProductCard key={c.slug} lang={lang} slug={c.slug} name={pc.name} tagline={pc.privateLabel} image={c.image} imageAlt={pc.imageAlt} color={c.color} family={ui.families[c.family]} photoNote={ui.product.photoComing} cta={ui.cta.viewProduct} />
            );
          })}
        </div>
      </section>

      <section className="container-site grid gap-12 pt-24 lg:grid-cols-12" aria-labelledby="pack-h">
        <div className="aspect-[4/3] overflow-hidden rounded-sm lg:col-span-5">
          <Img src="/image/about-labeling-line.webp" alt="" sizes="(min-width: 1024px) 38vw, 100vw" className="img-cover" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="pack-h" className={H2}>{p.packagingTitle}</h2>
          <div className="mt-8">
            <DefinitionRows rows={p.packaging} lang={lang} />
          </div>
        </div>
      </section>

      <section className="container-site pt-24" aria-labelledby="pl-process-h">
        <h2 id="pl-process-h" className={H2}>{p.processTitle}</h2>
        <div className="mt-12">
          <ProcessTimeline steps={p.process} />
        </div>
      </section>

      <section className="container-site grid gap-12 pt-24 lg:grid-cols-2" aria-labelledby="resp-h">
        <div>
          <h2 id="resp-h" className={H2}>{p.responsibilityTitle}</h2>
          <p className="prose-soap mt-6">{p.responsibility}</p>
          <Link href={href('/blog/private-label-black-soap-launch-guide', lang)} className="link-arrow mt-6">
            {p.responsibilityLink}
            <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
          </Link>
        </div>
        <div>
          <DocumentsList ui={ui} />
          <p className="mt-5 text-sm text-[var(--color-muted)]">{f.certificationNote}</p>
        </div>
      </section>

      <QuoteSection
        title={p.formTitle}
        text={p.formText}
        ui={ui}
        lang={lang}
        products={products.map((x) => ({ slug: x.slug, name: x.name }))}
        defaultType="privateLabel"
        source="/private-label"
      />
    </>
  );
}
