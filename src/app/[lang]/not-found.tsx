import Link from 'next/link';
import en from '@/content/en/ui';

/** Rendered for unknown product/article slugs inside a locale (static export: English fallback text). */
export default function LangNotFound() {
  return (
    <div className="container-site py-28">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4 text-5xl">{en.notFound.title}</h1>
      <p className="lead mt-6 max-w-xl">{en.notFound.text}</p>
      <Link className="btn btn-primary mt-10" href="/en">{en.notFound.home}</Link>
    </div>
  );
}
