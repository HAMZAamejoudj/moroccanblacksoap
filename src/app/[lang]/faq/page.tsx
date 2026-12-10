import Breadcrumbs from '@/components/Breadcrumbs';
import CtaBand from '@/components/CtaBand';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { PageHero } from '@/components/Section';
import { getContent } from '@/content';
import { href } from '@/lib/i18n';
import { langStaticParams, resolveLang, type LangParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';
import { graph, webPageSchema } from '@/lib/schema';

export const generateStaticParams = langStaticParams;

export async function generateMetadata({ params }: LangParams) {
  const lang = await resolveLang(params);
  const p = getContent(lang).pages.faq;
  return pageMetadata({ lang, path: '/faq', title: p.metaTitle, description: p.metaDescription });
}

const strip = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

export default async function FaqPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const { ui, pages } = getContent(lang);
  const p = pages.faq;
  // FAQPage markup is kept accurate even though Google now shows FAQ rich results only for a few authoritative sites.
  const faqSchema = {
    '@type': 'FAQPage',
    mainEntity: p.groups.flatMap((g) => g.items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: strip(it.a) } }))),
  };

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path: '/faq', name: p.metaTitle, description: p.metaDescription }), faqSchema)} />
      <PageHero eyebrow={p.eyebrow} title={p.h1} lead={p.lead}>
        <Breadcrumbs lang={lang} items={[{ name: ui.labels.breadcrumbHome, path: '/' }, { name: ui.nav.faq, path: '/faq' }]} />
      </PageHero>
      <div className="container-site grid gap-12 pt-6 lg:grid-cols-12">
        <nav aria-label={ui.labels.onThisPage} className="lg:col-span-3">
          <ul className="space-y-2 lg:sticky lg:top-28">
            {p.groups.map((g, i) => (
              <li key={g.title}>
                <a href={`#group-${i}`} className="text-[0.95rem] text-[var(--color-muted)] hover:text-[var(--color-ink)]">{g.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-16 lg:col-span-9">
          {p.groups.map((g, i) => (
            <section key={g.title} id={`group-${i}`} aria-labelledby={`group-${i}-h`} className="scroll-mt-28">
              <h2 id={`group-${i}-h`} className="display mb-6 text-[clamp(1.7rem,1.3rem+1.3vw,2.3rem)]">{g.title}</h2>
              <Faq items={g.items} lang={lang} />
            </section>
          ))}
        </div>
      </div>
      <CtaBand title={pages.home.finalCta.title} text={pages.home.finalCta.text} primary={{ label: ui.cta.contactTeam, href: href('/contact', lang) }} />
    </>
  );
}
