import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ArticleFilter from '@/components/ArticleFilter';
import Breadcrumbs from '@/components/Breadcrumbs';
import Img from '@/components/Img';
import JsonLd from '@/components/JsonLd';
import { ArticleCard } from '@/components/Cards';
import { PageHero } from '@/components/Section';
import { getContent } from '@/content';
import type { ArticleCategory } from '@/content/types';
import { href } from '@/lib/i18n';
import { langStaticParams, readingMinutes, resolveLang, type LangParams } from '@/lib/page';
import { absoluteUrl, pageMetadata } from '@/lib/seo';
import { ORG_ID, graph, webPageSchema } from '@/lib/schema';

export const generateStaticParams = langStaticParams;

export async function generateMetadata({ params }: LangParams) {
  const lang = await resolveLang(params);
  const p = getContent(lang).pages.blog;
  return pageMetadata({ lang, path: '/blog', title: p.metaTitle, description: p.metaDescription, image: '/og/blog.jpg' });
}

export default async function BlogPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const { ui, pages, articles } = getContent(lang);
  const p = pages.blog;
  const live = articles.filter((a) => a.status !== 'draft');
  const used = Array.from(new Set(live.map((a) => a.category))) as ArticleCategory[];
  const blogSchema = {
    '@type': 'Blog',
    name: p.h1,
    url: absoluteUrl('/blog', lang),
    inLanguage: lang,
    publisher: { '@id': ORG_ID },
    blogPost: [
      { '@type': 'BlogPosting', headline: p.guideTitle, url: absoluteUrl('/moroccan-black-soap-wholesale', lang), datePublished: '2026-12-10' },
      ...live.map((a) => ({ '@type': 'BlogPosting', headline: a.title, url: absoluteUrl(`/blog/${a.slug}`, lang), datePublished: a.date })),
    ],
  };
  const minutes = (n: number) => ui.labels.minRead.replace('{n}', String(n));

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path: '/blog', name: p.metaTitle, description: p.metaDescription, type: 'CollectionPage' }), blogSchema)} />
      <PageHero eyebrow={p.eyebrow} title={p.h1} lead={p.lead}>
        <Breadcrumbs lang={lang} items={[{ name: ui.labels.breadcrumbHome, path: '/' }, { name: ui.nav.blog, path: '/blog' }]} />
      </PageHero>

      {/* Featured: the existing wholesale guide is listed first */}
      <section className="container-site pt-4" aria-label={ui.labels.featured}>
        <article className="group relative grid gap-8 border-y border-[var(--color-line)] py-10 lg:grid-cols-12 lg:items-center">
          <div className="aspect-[16/9] overflow-hidden rounded-sm lg:col-span-7">
            <Img src="/image/wholesale-black-soap-display.webp" alt={pages.wholesaleGuide.heroImageAlt} priority sizes="(min-width: 1024px) 55vw, 100vw" className="img-cover transition-transform duration-700 group-hover:scale-[1.02]" />
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow">{ui.labels.featured} · {p.categories.sourcing}</p>
            <h2 className="display mt-4 text-[clamp(2.1rem,1.4rem+2.4vw,3.5rem)]">
              <Link href={href('/moroccan-black-soap-wholesale', lang)} className="after:absolute after:inset-0">{p.guideTitle}</Link>
            </h2>
            <p className="mt-4 text-[var(--color-muted)]">{p.guideText}</p>
            <span className="link-arrow mt-6">
              {ui.cta.readArticle}
              <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
            </span>
          </div>
        </article>
      </section>

      <section className="container-site pt-14" aria-label={ui.cta.allArticles}>
        <ArticleFilter categories={used.map((c) => ({ key: c, label: p.categories[c] }))} allLabel={ui.labels.filterAll} label={ui.labels.filterLabel}>
          <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {live.map((a) => (
              <div key={a.slug} data-cat={a.category}>
                <ArticleCard
                  lang={lang}
                  slug={a.slug}
                  title={a.title}
                  excerpt={a.excerpt}
                  image={a.image}
                  imageAlt={a.imageAlt}
                  category={p.categories[a.category]}
                  minutes={minutes(readingMinutes(a))}
                  cta={ui.cta.readArticle}
                />
              </div>
            ))}
          </div>
        </ArticleFilter>
      </section>
    </>
  );
}
