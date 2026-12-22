import { COMPANY } from '@/content/business';

/** Floating WhatsApp button across mobile and desktop. */
export default function FloatingWhatsApp({ label }: { label: string }) {
  return (
    <a
      href={COMPANY.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-5 end-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform hover:scale-105 [body:has(.sticky-quote-bar)_&]:bottom-24"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="size-7 fill-current"
      >
        <path d="M19.11 17.21c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.36-1.61-1.52-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29s.98 2.65 1.12 2.83c.14.18 1.93 2.95 4.68 4.13.65.28 1.16.45 1.56.57.65.21 1.25.18 1.72.11.52-.08 1.6-.65 1.82-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32ZM16.05 3C8.86 3 3 8.84 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A13.02 13.02 0 0 0 16.05 29C23.24 29 29 23.16 29 16S23.24 3 16.05 3Zm0 23.77c-1.95 0-3.87-.52-5.54-1.51l-.4-.24-3.96 1.04 1.06-3.86-.26-.4a10.74 10.74 0 0 1-1.65-5.73c0-5.94 4.84-10.77 10.75-10.77 5.93 0 10.75 4.83 10.75 10.77 0 5.93-4.82 10.7-10.75 10.7Z" />
      </svg>
    </a>
  );
}
