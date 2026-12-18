import type { Metadata } from 'next';
import Link from 'next/link';
import { inter, cormorant } from '@/lib/fonts';
import './../styles/globals.css';

export const metadata: Metadata = { title: 'Page not found | Moroccan Black Soap', robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="min-h-screen">
        <main className="container-site py-28">
          <p className="eyebrow">404</p>
          <h1 className="display mt-4 text-5xl">This page could not be found</h1>
          <p className="lead mt-6 max-w-xl">The page may have moved. Choose your language to continue.</p>
          <ul className="mt-10 flex flex-wrap gap-3">
            <li><Link className="btn btn-primary" href="/en">English</Link></li>
            <li><Link className="btn btn-secondary" href="/fr">Français</Link></li>
            <li><Link className="btn btn-secondary" href="/ar">العربية</Link></li>
            <li><Link className="btn btn-secondary" href="/de">Deutsch</Link></li>
          </ul>
        </main>
      </body>
    </html>
  );
}
