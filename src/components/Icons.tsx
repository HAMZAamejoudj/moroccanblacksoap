/** Simple custom line icon matching Lucide's 1.5px stroke style (Lucide has no kessa glove). */
export function KessaGloveIcon({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 21V11.5a2 2 0 0 1 4 0V9a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v5.5A4.5 4.5 0 0 1 14.5 21H7Z" />
      <path d="M7 14.5 4.6 12a1.7 1.7 0 0 0-2.4 2.4L7 19" />
      <path d="M10 17h1M13 17h1M16 17h1M10 19.5h1M13 19.5h1" />
    </svg>
  );
}
