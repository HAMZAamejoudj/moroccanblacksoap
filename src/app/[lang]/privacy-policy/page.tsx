import Breadcrumbs from '@/components/Breadcrumbs';
import { getContent } from '@/content';
import { langStaticParams, resolveLang, type LangParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';

export const generateStaticParams = langStaticParams;

export async function generateMetadata({ params }: LangParams) {
  const lang = await resolveLang(params);
  const p = getContent(lang).pages.privacy;
  return pageMetadata({ lang, path: '/privacy-policy', title: p.metaTitle, description: p.metaDescription });
}

export default async function LegalPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const { ui, pages } = getContent(lang);
  const p = pages.privacy;
  return (
    <div className="container-site pt-10">
      <Breadcrumbs lang={lang} items={[{ name: ui.labels.breadcrumbHome, path: '/' }, { name: p.h1, path: '/privacy-policy' }]} />
      <article className="mt-10 max-w-3xl">
        <h1 className="display text-[clamp(2.2rem,1.6rem+2vw,3.2rem)]">{p.h1}</h1>
        <p className="mt-4 text-sm text-[var(--color-muted)]">{p.updated}</p>
        <div className="prose-soap mt-10">
          {p.sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <p className="mt-3">{s.text}</p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
