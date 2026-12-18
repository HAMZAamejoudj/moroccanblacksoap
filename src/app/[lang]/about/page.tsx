import Breadcrumbs from '@/components/Breadcrumbs';
import CtaBand from '@/components/CtaBand';
import Img from '@/components/Img';
import JsonLd from '@/components/JsonLd';
import { getContent } from '@/content';
import { COMPANY } from '@/content/business';
import { href } from '@/lib/i18n';
import { langStaticParams, resolveLang, type LangParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';
import { graph, webPageSchema } from '@/lib/schema';

export const generateStaticParams = langStaticParams;

export async function generateMetadata({ params }: LangParams) {
  const lang = await resolveLang(params);
  const p = getContent(lang).pages.about;
  return pageMetadata({ lang, path: '/about', title: p.metaTitle, description: p.metaDescription, image: '/image/about-hammam-scene.webp', imageAlt: p.heroImageAlt });
}

const H2 = 'display text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)]';

export default async function AboutPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const { ui, pages } = getContent(lang);
  const p = pages.about;

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path: '/about', name: p.metaTitle, description: p.metaDescription, type: 'AboutPage' }))} />
      <section className="container-site pt-10">
        <Breadcrumbs lang={lang} items={[{ name: ui.labels.breadcrumbHome, path: '/' }, { name: ui.nav.about, path: '/about' }]} />
        <div className="mt-10 max-w-4xl">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="display mt-5 text-[clamp(2.3rem,1.5rem+3vw,4rem)]">{p.h1}</h1>
          <p className="lead mt-6 max-w-2xl">{p.lead}</p>
        </div>
        <div className="mt-12 aspect-[21/9] overflow-hidden rounded-sm">
          <Img src="/image/about-hammam-scene.webp" alt={p.heroImageAlt} priority sizes="100vw" className="img-cover" />
        </div>
      </section>

      <section className="container-site grid gap-12 pt-24 lg:grid-cols-12">
        <h2 className={`${H2} lg:col-span-4`}>{p.storyTitle}</h2>
        <div className="prose-soap lg:col-span-7 lg:col-start-6">
          {p.story.map((t) => <p key={t}>{t}</p>)}
        </div>
      </section>

      <section className="container-site grid gap-12 pt-24 lg:grid-cols-12 lg:items-center">
        <div className="aspect-[4/3] overflow-hidden rounded-sm lg:col-span-5">
          <Img src="/image/home-olive-ingredients.webp" alt="" sizes="(min-width: 1024px) 38vw, 100vw" className="img-cover" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className={H2}>{p.sourcingTitle}</h2>
          <div className="prose-soap mt-6">
            {p.sourcing.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
      </section>

      <section className="container-site pt-24" aria-labelledby="qc-h">
        <h2 id="qc-h" className={H2}>{p.qualityTitle}</h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {p.quality.map((q, i) => (
            <li key={q} className="border-t border-[var(--color-ink)] pt-5">
              <span className="display text-[2.2rem] leading-none text-[var(--color-accent)]">0{i + 1}</span>
              <p className="mt-3 text-[0.95rem]">{q}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 font-semibold">{p.qualityOutro}</p>
      </section>

      <section className="container-site grid gap-12 pt-24 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className={H2}>{p.shippingTitle}</h2>
          <p className="prose-soap mt-6">{p.shipping}</p>
          <h2 className={`${H2} mt-16`}>{p.valuesTitle}</h2>
          <ul className="mt-8 border-t border-[var(--color-line)]">
            {p.values.map((v) => (
              <li key={v.title} className="border-b border-[var(--color-line)] py-5">
                <p className="font-semibold">{v.title}</p>
                <p className="mt-1 text-[var(--color-muted)]">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <aside className="self-start rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-8 lg:col-span-5 lg:col-start-8">
          <h2 className="display text-[1.8rem]">{p.contactTitle}</h2>
          <dl className="mt-6 space-y-4 text-[0.95rem]">
            <div><dt className="font-semibold">{ui.siteName}</dt><dd className="text-[var(--color-muted)]">{ui.footer.operatedBy}</dd></div>
            <div><dt className="font-semibold">{pages.contact.addressLabel}</dt><dd className="text-[var(--color-muted)]" dir="ltr">{COMPANY.address.street}, {COMPANY.address.city}, {COMPANY.address.countryName}</dd></div>
            <div><dt className="font-semibold">{pages.contact.emailLabel}</dt><dd><a className="underline underline-offset-4" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></dd></div>
            <div><dt className="font-semibold">{pages.contact.whatsappLabel}</dt><dd><a className="underline underline-offset-4" href={COMPANY.whatsapp} rel="noopener" dir="ltr">{COMPANY.phoneDisplay}</a></dd></div>
          </dl>
        </aside>
      </section>

      <CtaBand title={pages.home.finalCta.title} text={pages.home.finalCta.text} primary={{ label: ui.cta.contactTeam, href: href('/contact', lang) }} />
    </>
  );
}
