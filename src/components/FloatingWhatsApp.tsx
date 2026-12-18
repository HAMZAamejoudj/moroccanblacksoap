import { MessageCircle } from 'lucide-react';
import { COMPANY } from '@/content/business';

/** Mobile-only floating WhatsApp button (hidden from md up, where the header shows contact options). */
export default function FloatingWhatsApp({ label }: { label: string }) {
  return (
    <a
      href={COMPANY.whatsapp}
      rel="noopener"
      aria-label={label}
      className="fixed bottom-5 end-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#1f7a4d] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 md:hidden [body:has(.sticky-quote-bar)_&]:bottom-24"
    >
      <MessageCircle aria-hidden className="size-6" strokeWidth={1.75} />
    </a>
  );
}
