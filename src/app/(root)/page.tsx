import type { Metadata } from 'next';
import Link from 'next/link';

/**
 * Fallback only. On Vercel, vercel.json permanently redirects "/" to "/en" at the edge before this
 * file is served; on Apache, public/.htaccess does the same. This page exists so a static host
 * without redirect rules still lands visitors on the English homepage.
 */
export const metadata: Metadata = {
  title: 'Moroccan Black Soap',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://www.moroccanblacksoap.com/en' },
};

export default function RootPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/en" />
      <main style={{ fontFamily: 'system-ui, sans-serif', padding: '4rem 1.5rem', textAlign: 'center', background: '#f5f3ed', minHeight: '100vh' }}>
      <p>
        <Link href="/en">Moroccan Black Soap — English</Link> · <Link href="/fr">Français</Link> · <Link href="/ar">العربية</Link> · <Link href="/de">Deutsch</Link>
      </p>
    </main>
    </>
  );
}
