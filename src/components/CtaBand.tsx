import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { COMPANY } from '@/content/business';

/** Closing call to action, used once at the end of a page. */
export default function CtaBand({
  title,
  text,
  primary,
}: {
  title: string;
  text: string;
  primary: { label: string; href: string };
}) {
  return (
    <section className="container-site mt-24">
      <div className="relative overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-tint)] px-6 py-14 text-white md:px-14 md:py-20">
        <div className="max-w-2xl">
          <h2 className="display text-[clamp(1.9rem,1.3rem+2vw,3rem)] !text-white">{title}</h2>
          <p className="mt-5 text-[1.05rem] text-white/75">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={primary.href} className="btn btn-light">
              {primary.label}
            </Link>
            <a href={COMPANY.whatsapp} rel="noopener" className="btn btn-ghost-light">
              <MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
