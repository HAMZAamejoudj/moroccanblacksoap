import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import CtaBand from '@/components/CtaBand';
import Faq from '@/components/Faq';
import Img from '@/components/Img';
import JsonLd from '@/components/JsonLd';
import { ArticleCard, ProductCard } from '@/components/Cards';
import { Inline } from '@/components/RichText';
import { getContent } from '@/content';
import { LIVE_CATALOG } from '@/content/catalog';
import { EDITORIAL } from '@/content/business';
import { href } from '@/lib/i18n';
import { langStaticParams, readingMinutes, resolveLang, type LangParams } from '@/lib/page';
import { absoluteUrl, pageMetadata } from '@/lib/seo';
import { ORG_ID, graph, webPageSchema } from '@/lib/schema';
import { SITE_URL } from '@/lib/site';

export const generateStaticParams = langStaticParams;

export async function generateMetadata({ params }: LangParams) {
  const lang = await resolveLang(params);
  const p = getContent(lang).pages.benefits;
  return pageMetadata({ lang, path: '/benefits', title: p.metaTitle, description: p.metaDescription, image: '/og/benefits.jpg', imageAlt: p.heroImageAlt });
}

const H2 = 'display text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)]';

export default async function BenefitsPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const { ui, pages, products, articles } = getContent(lang);
  const p = pages.benefits;
  const toc = [
    ...p.sections.map((s) => ({ id: s.id, title: s.title })),
    { id: p.evidence.id, title: p.evidence.title },
    { id: p.howTo.id, title: p.howTo.title },
    { id: p.formulations.id, title: p.formulations.title },
    { id: p.professional.id, title: p.professional.title },
    { id: p.precautions.id, title: p.precautions.title },
    { id: p.storage.id, title: p.storage.title },
    { id: p.quality.id, title: p.quality.title },
    { id: 'faq', title: ui.labels.faqTitle },
  ];
  const article = {
    '@type': 'Article',
    headline: p.h1,
    description: p.metaDescription,
    image: `${SITE_URL}/image/home-hammam-arm.webp`,
    datePublished: EDITORIAL.publishedISO,
    dateModified: EDITORIAL.publishedISO,
    inLanguage: lang,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: absoluteUrl('/benefits', lang),
  };
  const related = ['how-to-use-moroccan-black-soap-hammam', 'black-soap-marketing-claims-guide', 'beldi-soap-vs-african-black-soap']
    .map((s) => articles.find((a) => a.slug === s)!)
    .filter(Boolean);

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path: '/benefits', name: p.metaTitle, description: p.metaDescription }), article)} />
      <header className="container-site grid gap-10 pt-10 pb-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Breadcrumbs lang={lang} items={[{ name: ui.labels.breadcrumbHome, path: '/' }, { name: ui.nav.benefits, path: '/benefits' }]} />
          <p className="eyebrow mt-10">{p.eyebrow}</p>
          <h1 className="display mt-5 text-[clamp(2.3rem,1.5rem+3vw,4rem)]">{p.h1}</h1>
          <p className="lead mt-6 max-w-2xl">{p.lead}</p>
          <p className="mt-6 text-sm text-[var(--color-muted)]">
            {EDITORIAL.author === 'Moroccan Black Soap editorial team' ? ui.siteName : EDITORIAL.author} · {p.reviewed}
          </p>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-sm lg:col-span-5">
          <Img src="/image/home-hammam-arm.webp" alt={p.heroImageAlt} priority sizes="(min-width: 1024px) 40vw, 100vw" className="img-cover" />
        </div>
      </header>

      <div className="container-site grid gap-12 border-t border-[var(--color-line)] pt-12 lg:grid-cols-12">
        <nav aria-labelledby="toc-h" className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p id="toc-h" className="eyebrow mb-4">{ui.labels.onThisPage}</p>
            <ol className="space-y-2 text-[0.92rem]">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-[var(--color-muted)] hover:text-[var(--color-ink)]">{t.title}</a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="space-y-20 lg:col-span-9">
          {p.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
              <h2 id={`${s.id}-h`} className={H2}>{s.title}</h2>
              <div className="prose-soap mt-6">
                {s.paragraphs.map((t) => (
                  <p key={t}>
                    <Inline text={t} lang={lang} />
                  </p>
                ))}
              </div>
              {'table' in s && s.table ? (
                <div className="mt-8 overflow-x-auto" role="region" aria-labelledby={`${s.id}-h`} tabIndex={0}>
                  <table className="table-soap min-w-[34rem]">
                    <thead>
                      <tr>
                        {s.table.head.map((h, i) => (
                          <th key={i} scope="col">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r) => (
                        <tr key={r[0]}>
                          <th scope="row">{r[0]}</th>
                          {r.slice(1).map((c, i) => (
                            <td key={i}>{c}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
              {'link' in s && s.link ? (
                <Link href={href(s.link.href, lang)} className="link-arrow mt-6">
                  {s.link.label}
                  <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
                </Link>
              ) : null}
            </section>
          ))}

          <section id={p.evidence.id} aria-labelledby="evidence-h" className="scroll-mt-28">
            <h2 id="evidence-h" className={H2}>{p.evidence.title}</h2>
            <p className="prose-soap mt-6">
              <Inline text={p.evidence.intro} lang={lang} />
            </p>
            <div className="mt-8 overflow-x-auto" role="region" aria-labelledby="evidence-h" tabIndex={0}>
              <table className="table-soap min-w-[40rem]">
                <thead>
                  <tr>
                    {p.evidence.head.map((h) => (
                      <th key={h} scope="col">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {p.evidence.rows.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row">{r[0]}</th>
                      <td className="text-[var(--color-night)]">{r[1]}</td>
                      <td>{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id={p.howTo.id} aria-labelledby="howto-h" className="grid scroll-mt-28 gap-10 md:grid-cols-5">
            <div className="md:col-span-3">
              <h2 id="howto-h" className={H2}>{p.howTo.title}</h2>
              <ol className="mt-8 space-y-5">
                {p.howTo.steps.map((s, i) => (
                  <li key={s} className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-[var(--color-line)] pb-5">
                    <span className="display text-[1.6rem] leading-none text-[var(--color-accent)]">{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-[0.95rem] text-[var(--color-muted)]">{p.howTo.frequency}</p>
            </div>
            <div className="aspect-[3/4] overflow-hidden rounded-sm md:col-span-2">
              <Img src="/image/home-kessa-glove.webp" alt="" sizes="(min-width: 768px) 30vw, 100vw" className="img-cover" />
            </div>
          </section>

          <section id={p.formulations.id} aria-labelledby="form-h" className="scroll-mt-28">
            <h2 id="form-h" className={H2}>{p.formulations.title}</h2>
            <p className="prose-soap mt-6">{p.formulations.text}</p>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 xl:grid-cols-4">
              {LIVE_CATALOG.filter((c) => c.kind === 'product').map((c) => {
                const pc = products.find((x) => x.slug === c.slug)!;
                return <ProductCard key={c.slug} lang={lang} slug={c.slug} name={pc.name} tagline={pc.tagline} image={c.image} imageAlt={pc.imageAlt} color={c.color} family={ui.families[c.family]} photoNote={ui.product.photoComing} cta={ui.cta.viewProduct} />;
              })}
            </div>
          </section>

          <section id={p.professional.id} aria-labelledby="pro-h" className="scroll-mt-28">
            <h2 id="pro-h" className={H2}>{p.professional.title}</h2>
            <div className="prose-soap mt-6">
              {p.professional.paragraphs.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <Link href={href(p.professional.link.href, lang)} className="link-arrow mt-6">
              {p.professional.link.label}
              <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
            </Link>
          </section>

          <section id={p.precautions.id} aria-labelledby="prec-h" className="scroll-mt-28 border-s-2 border-[var(--color-accent)] bg-[var(--color-surface)] p-8">
            <h2 id="prec-h" className="display text-[1.9rem]">{p.precautions.title}</h2>
            <ul className="mt-5 space-y-2.5">
              {p.precautions.items.map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-[var(--color-accent)]" />
                  {t}
                </li>
              ))}
            </ul>
          </section>

          <section id={p.storage.id} aria-labelledby="storage-h" className="scroll-mt-28">
            <h2 id="storage-h" className={H2}>{p.storage.title}</h2>
            <p className="prose-soap mt-6">{p.storage.text}</p>
          </section>

          <section id={p.quality.id} aria-labelledby="quality-h" className="scroll-mt-28">
            <h2 id="quality-h" className={H2}>{p.quality.title}</h2>
            <p className="prose-soap mt-6">{p.quality.text}</p>
            <Link href={href(p.quality.link.href, lang)} className="link-arrow mt-6">
              {p.quality.link.label}
              <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
            </Link>
          </section>

          <section id="faq" aria-labelledby="faq-h" className="scroll-mt-28">
            <h2 id="faq-h" className={H2}>{ui.labels.faqTitle}</h2>
            <div className="mt-8">
              <Faq items={p.faq} lang={lang} />
            </div>
          </section>

          <section aria-labelledby="sources-h">
            <h2 id="sources-h" className="eyebrow">{ui.labels.sources}</h2>
            <ul className="mt-4 space-y-2 text-[0.93rem]">
              {p.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} rel="noopener" target="_blank" className="text-[var(--color-muted)] underline decoration-[var(--color-line)] underline-offset-4 hover:text-[var(--color-ink)]">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>

      <section className="container-site pt-24" aria-labelledby="related-h">
        <h2 id="related-h" className={H2}>{ui.labels.relatedArticles}</h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {related.map((a) => (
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

      <CtaBand title={pages.home.finalCta.title} text={pages.home.finalCta.text} primary={{ label: ui.cta.samples, href: href('/contact', lang) }} />
    </>
  );
}
