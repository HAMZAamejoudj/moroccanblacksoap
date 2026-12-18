import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuoteForm from '@/components/QuoteForm';
import JsonLd from '@/components/JsonLd';
import { getContent } from '@/content';
import { COMPANY } from '@/content/business';
import { LIVE_CATALOG } from '@/content/catalog';
import { facts, langStaticParams, resolveLang, type LangParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';
import { graph, webPageSchema } from '@/lib/schema';

export const generateStaticParams = langStaticParams;

export async function generateMetadata({ params }: LangParams) {
  const lang = await resolveLang(params);
  const p = getContent(lang).pages.contact;
  return pageMetadata({ lang, path: '/contact', title: p.metaTitle, description: p.metaDescription });
}

export default async function ContactPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const { ui, pages, products } = getContent(lang);
  const p = pages.contact;
  const f = facts(lang);
  const rows = [
    { Icon: Mail, label: p.emailLabel, value: <a href={`mailto:${COMPANY.email}`} className="underline decoration-[var(--color-line)] underline-offset-4 hover:decoration-current">{COMPANY.email}</a> },
    { Icon: MessageCircle, label: p.whatsappLabel, value: <a href={COMPANY.whatsapp} rel="noopener" dir="ltr" className="underline decoration-[var(--color-line)] underline-offset-4 hover:decoration-current">{COMPANY.phoneDisplay}</a> },
    { Icon: MapPin, label: p.addressLabel, value: <span dir="ltr">{COMPANY.address.street}, {COMPANY.address.city}, {COMPANY.address.countryName}</span> },
    { Icon: Clock, label: p.hoursLabel, value: ui.footer.hours },
  ];

  return (
    <>
      <JsonLd data={graph(webPageSchema({ lang, path: '/contact', name: p.metaTitle, description: p.metaDescription, type: 'ContactPage' }))} />
      <div className="container-site grid gap-14 pt-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Breadcrumbs lang={lang} items={[{ name: ui.labels.breadcrumbHome, path: '/' }, { name: ui.nav.contact, path: '/contact' }]} />
          <p className="eyebrow mt-10">{p.eyebrow}</p>
          <h1 className="display mt-5 text-[clamp(2.3rem,1.5rem+3vw,3.8rem)]">{p.h1}</h1>
          <p className="lead mt-6">{p.lead}</p>
          <h2 className="mt-12 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-muted)]">{p.directTitle}</h2>
          <dl className="mt-4 border-t border-[var(--color-ink)]">
            {rows.map(({ Icon, label, value }) => (
              <div key={label} className="flex gap-4 border-b border-[var(--color-line)] py-4">
                <Icon aria-hidden className="mt-1 size-4 shrink-0 text-[var(--color-accent)]" strokeWidth={1.6} />
                <div>
                  <dt className="text-sm font-semibold">{label}</dt>
                  <dd className="text-[0.98rem] text-[var(--color-muted)]">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <h2 className="mt-12 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-muted)]">{p.expectTitle}</h2>
          <ol className="mt-4 space-y-3">
            {p.expect.map((t, i) => (
              <li key={t} className="grid grid-cols-[2rem_1fr] text-[0.98rem]">
                <span className="display text-[1.3rem] text-[var(--color-accent)]">{i + 1}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </div>
        <section id="quote" aria-labelledby="form-h" className="scroll-mt-24 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-6 md:p-10 lg:col-span-7">
          <h2 id="form-h" className="display text-[2rem]">{ui.form.title}</h2>
          <p className="mb-6 mt-2 text-sm text-[var(--color-muted)]">{f.quoteReply}.</p>
          <QuoteForm form={ui.form} docs={ui.docs} lang={lang} source="/contact" products={LIVE_CATALOG.map((c) => ({ slug: c.slug, name: products.find((x) => x.slug === c.slug)!.name }))} defaultType="bulk" />
        </section>
      </div>
    </>
  );
}
