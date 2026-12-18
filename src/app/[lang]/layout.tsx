import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import JsonLd from '@/components/JsonLd';
import { getContent } from '@/content';
import { LOCALE_META, isLocale } from '@/lib/i18n';
import { langStaticParams } from '@/lib/page';
import { SITE_URL } from '@/lib/site';
import { graph, organizationSchema, websiteSchema } from '@/lib/schema';
import { cormorant, inter, plexArabic } from '@/lib/fonts';
import '../../styles/globals.css';


export const dynamicParams = false;
export const generateStaticParams = langStaticParams;

export const viewport: Viewport = {
  themeColor: '#1f2a1f',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Moroccan Black Soap',
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
};

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const content = getContent(lang);
  const meta = LOCALE_META[lang];

  return (
    <html lang={meta.htmlLang} dir={meta.dir} className={`${inter.variable} ${cormorant.variable}${lang === 'ar' ? ` ${plexArabic.variable}` : ''}`}>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[var(--color-night)] focus:px-5 focus:py-3 focus:text-white"
        >
          {content.ui.skipToContent}
        </a>
        <JsonLd data={graph(organizationSchema(), websiteSchema(lang))} />
        <Header lang={lang} ui={content.ui} />
        <main id="main">{children}</main>
        <Footer lang={lang} content={content} />
        <FloatingWhatsApp label={content.ui.whatsappFloat} />
      </body>
    </html>
  );
}
