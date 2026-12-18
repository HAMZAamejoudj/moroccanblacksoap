import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import CtaBand from '@/components/CtaBand';
import Img from '@/components/Img';
import JsonLd from '@/components/JsonLd';
import { Inline } from '@/components/RichText';
import { getContent } from '@/content';
import { EDITORIAL } from '@/content/business';
import { href } from '@/lib/i18n';
import { langStaticParams, resolveLang, type LangParams } from '@/lib/page';
import { absoluteUrl, pageMetadata } from '@/lib/seo';
import { ORG_ID, graph, webPageSchema } from '@/lib/schema';
import { SITE_URL } from '@/lib/site';

export const generateStaticParams = langStaticParams;
const PATH = '/moroccan-black-soap-wholesale';
const IMAGE = '/image/wholesale-black-soap-display.webp';

export async function generateMetadata({ params }: LangParams) {
  const lang = await resolveLang(params);
  const p = getContent(lang).pages.wholesaleGuide;
  return pageMetadata({ lang, path: PATH, title: p.metaTitle, description: p.metaDescription, image: IMAGE, imageAlt: p.heroImageAlt, type: 'article', publishedTime: EDITORIAL.publishedISO });
}

export default async function WholesaleGuide({ params }: LangParams) {
  const lang = await resolveLang(params);
  const { ui, pages } = getContent(lang);
  const p = pages.wholesaleGuide;
  const article = {
    '@type': 'Article',
    headline: p.h1,
    description: p.metaDescription,
    image: `${SITE_URL}${IMAGE}`,
    dateModified: EDITORIAL.publishedISO,
    inLanguage: lang,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: absoluteUrl(PATH, lang),
  };

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path: PATH, name: p.metaTitle, description: p.metaDescription }), article)} />
      <header className="container-site pt-10">
        <Breadcrumbs lang={lang} items={[{ name: ui.labels.breadcrumbHome, path: '/' }, { name: ui.nav.blog, path: '/blog' }, { name: ui.nav.wholesaleGuide, path: PATH }]} />
        <div className="mt-10 max-w-4xl">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="display mt-5 text-[clamp(2.3rem,1.5rem+3vw,4rem)]">{p.h1}</h1>
          <p className="lead mt-6 max-w-2xl">{p.lead}</p>
          <p className="mt-5 text-sm text-[var(--color-muted)]">{ui.siteName} · {p.updated}</p>
        </div>
        <div className="mt-12 aspect-[21/9] overflow-hidden rounded-sm">
          <Img src={IMAGE} alt={p.heroImageAlt} priority sizes="100vw" className="img-cover" />
        </div>
      </header>

      <div className="container-site grid gap-12 pt-14 lg:grid-cols-12">
        <nav aria-labelledby="toc-h" className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p id="toc-h" className="eyebrow mb-4">{ui.labels.onThisPage}</p>
            <ol className="space-y-2 text-[0.92rem]">
              {p.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-[var(--color-muted)] hover:text-[var(--color-ink)]">{s.title}</a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <article className="space-y-16 lg:col-span-8">
          {p.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28" aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`} className="display text-[clamp(1.8rem,1.3rem+1.6vw,2.5rem)]">{s.title}</h2>
              <div className="prose-soap mt-6">
                {s.paragraphs.map((t) => (
                  <p key={t}>
                    <Inline text={t} lang={lang} />
                  </p>
                ))}
              </div>
              {'points' in s && s.points ? (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.points.map((pt) => (
                    <li key={pt} className="rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-1.5 text-sm">{pt}</li>
                  ))}
                </ul>
              ) : null}
              {'checklist' in s && s.checklist ? (
                <ol className="mt-8 grid gap-px overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-2">
                  {s.checklist.map((c, i) => (
                    <li key={c.title} className="bg-[var(--color-surface)] p-6">
                      <p className="text-sm font-semibold text-[var(--color-accent)]">0{i + 1}</p>
                      <p className="mt-1 font-semibold">{c.title}</p>
                      <p className="mt-1.5 text-[0.93rem] text-[var(--color-muted)]">{c.text}</p>
                    </li>
                  ))}
                </ol>
              ) : null}
              {'link' in s && s.link ? (
                <Link href={href(s.link.href, lang)} className="link-arrow mt-6">
                  {s.link.label}
                  <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
                </Link>
              ) : null}
            </section>
          ))}
          <div className="flex flex-wrap gap-3 border-t border-[var(--color-line)] pt-10">
            <Link href={href('/bulk-order', lang)} className="btn btn-primary">{ui.cta.exploreBulk}</Link>
            <Link href={href('/private-label', lang)} className="btn btn-secondary">{ui.cta.startPrivateLabel}</Link>
          </div>
        </article>
      </div>
      <CtaBand title={pages.home.finalCta.title} text={pages.home.finalCta.text} primary={{ label: ui.cta.wholesaleQuote, href: href('/contact', lang) }} />
    </>
  );
}
