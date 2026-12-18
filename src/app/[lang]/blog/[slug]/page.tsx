import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import Faq from '@/components/Faq';
import Img from '@/components/Img';
import JsonLd from '@/components/JsonLd';
import { ArticleCard, ProductCard } from '@/components/Cards';
import { Blocks } from '@/components/RichText';
import { getArticle, getContent } from '@/content';
import { ARTICLE_SLUGS, getCatalogItem } from '@/content/catalog';
import { EDITORIAL } from '@/content/business';
import { LOCALES, LOCALE_META, asLocale, href } from '@/lib/i18n';
import { readingMinutes, wordCount } from '@/lib/page';
import { absoluteUrl, pageMetadata } from '@/lib/seo';
import { ORG_ID, graph, webPageSchema } from '@/lib/schema';
import { SITE_URL } from '@/lib/site';

type Params = { params: Promise<{ lang: string; slug: string }> };


export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => ARTICLE_SLUGS.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: Params) {
  const { lang: l, slug } = await params;
  const lang = asLocale(l);
  const a = getArticle(lang, slug);
  if (!a) return {};
  const meta = pageMetadata({
    lang,
    path: `/blog/${slug}`,
    title: a.metaTitle ?? a.title,
    description: a.description,
    image: a.image,
    imageAlt: a.imageAlt,
    type: 'article',
    publishedTime: a.date,
    modifiedTime: a.updated ?? a.date,
  });
  return a.status === 'draft' ? { ...meta, robots: { index: false, follow: false } } : meta;
}

export default async function ArticlePage({ params }: Params) {
  const { lang: l, slug } = await params;
  const lang = asLocale(l);
  const a = getArticle(lang, slug);
  if (!a) notFound();
  const { ui, pages, products, articles } = getContent(lang);
  const path = `/blog/${slug}`;
  const toc = a.body.filter((b): b is Extract<typeof b, { t: 'h2' }> => b.t === 'h2');
  const date = new Intl.DateTimeFormat(LOCALE_META[lang].dateLocale, { dateStyle: 'long' }).format(new Date(a.date));
  const minutes = ui.labels.minRead.replace('{n}', String(readingMinutes(a)));

  const posting = {
    '@type': ['Article', 'BlogPosting'],
    '@id': `${absoluteUrl(path, lang)}#article`,
    headline: a.title,
    description: a.description,
    image: `${SITE_URL}${a.image}`,
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    inLanguage: lang,
    wordCount: wordCount(a),
    articleSection: pages.blog.categories[a.category],
    author: { '@type': 'Organization', '@id': ORG_ID, name: EDITORIAL.author, url: absoluteUrl('/about', lang) },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: absoluteUrl(path, lang),
    ...(a.sources?.length ? { citation: a.sources.map((s) => s.url) } : {}),
  };

  const relatedProducts = a.relatedProducts.map((s) => ({ c: getCatalogItem(s), p: products.find((x) => x.slug === s) })).filter((x) => x.c && x.p && x.c.status === 'live');
  const relatedArticles = a.relatedArticles.map((s) => articles.find((x) => x.slug === s && x.status !== 'draft')).filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path, name: a.title, description: a.description }), posting)} />
      <article>
        <header className="container-site pt-10">
          <Breadcrumbs lang={lang} items={[{ name: ui.labels.breadcrumbHome, path: '/' }, { name: ui.nav.blog, path: '/blog' }, { name: a.title, path }]} />
          <div className="mt-10 max-w-4xl">
            <p className="eyebrow">{pages.blog.categories[a.category]}</p>
            <h1 className="display mt-5 text-[clamp(2.2rem,1.5rem+2.8vw,3.8rem)]">{a.title}</h1>
            <p className="lead mt-6 max-w-2xl">{a.excerpt}</p>
            <p className="mt-6 flex flex-wrap gap-x-3 text-sm text-[var(--color-muted)]">
              <span>{ui.labels.by} {ui.siteName}</span>
              <span aria-hidden>·</span>
              <span>{ui.labels.published} <time dateTime={a.date}>{date}</time></span>
              <span aria-hidden>·</span>
              <span>{minutes}</span>
            </p>
          </div>
          <div className="mt-10 aspect-[16/9] overflow-hidden rounded-sm lg:aspect-[21/9]">
            <Img src={a.image} alt={a.imageAlt} priority sizes="100vw" className="img-cover" />
          </div>
        </header>

        <div className="container-site grid gap-12 pt-14 lg:grid-cols-12">
          {toc.length > 2 ? (
            <nav aria-labelledby="toc-h" className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p id="toc-h" className="eyebrow mb-4">{ui.labels.onThisPage}</p>
                <ol className="space-y-2 text-[0.92rem]">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="text-[var(--color-muted)] hover:text-[var(--color-ink)]">{t.text}</a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
          ) : null}
          <div className={toc.length > 2 ? 'lg:col-span-8 lg:col-start-5' : 'lg:col-span-8 lg:col-start-3'}>
            <div className="prose-soap [&_h2]:scroll-mt-28">
              <Blocks blocks={a.body} lang={lang} todoFallback={a.status === 'draft' ? '' : ui.todoPublic} />
            </div>

            {a.faq?.length ? (
              <section className="mt-16" aria-labelledby="article-faq-h">
                <h2 id="article-faq-h" className="display mb-6 text-[2rem]">{ui.labels.faqTitle}</h2>
                <Faq items={a.faq} lang={lang} />
              </section>
            ) : null}

            {a.sources?.length ? (
              <section className="mt-14" aria-labelledby="sources-h">
                <h2 id="sources-h" className="eyebrow">{ui.labels.sources}</h2>
                <ul className="mt-4 space-y-2 text-[0.93rem]">
                  {a.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} rel="noopener" target="_blank" className="text-[var(--color-muted)] underline decoration-[var(--color-line)] underline-offset-4 hover:text-[var(--color-ink)]">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <aside className="mt-16 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-8 md:p-10">
              <h2 className="display text-[1.9rem]">{a.cta.title}</h2>
              <p className="mt-3 text-[var(--color-muted)]">{a.cta.text}</p>
              <Link href={href(a.cta.href, lang)} className="btn btn-primary mt-6">
                {a.cta.label}
                <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
              </Link>
            </aside>
          </div>
        </div>
      </article>

      {relatedProducts.length ? (
        <section className="container-site pt-24" aria-labelledby="rp-h">
          <h2 id="rp-h" className="display text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)]">{ui.labels.relatedProducts}</h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map(({ c, p }) => (
              <ProductCard key={c!.slug} lang={lang} slug={c!.slug} name={p!.name} tagline={p!.tagline} image={c!.image} imageAlt={p!.imageAlt} color={c!.color} family={ui.families[c!.family]} photoNote={ui.product.photoComing} cta={ui.cta.viewProduct} />
            ))}
          </div>
        </section>
      ) : null}
      {relatedArticles.length ? (
        <section className="container-site pt-24" aria-labelledby="ra-h">
          <h2 id="ra-h" className="display text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)]">{ui.labels.relatedArticles}</h2>
          <div className="mt-10 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((r) => (
              <ArticleCard
                key={r.slug}
                lang={lang}
                slug={r.slug}
                title={r.title}
                excerpt={r.excerpt}
                image={r.image}
                imageAlt={r.imageAlt}
                category={pages.blog.categories[r.category]}
                minutes={ui.labels.minRead.replace('{n}', String(readingMinutes(r)))}
                cta={ui.cta.readArticle}
              />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
