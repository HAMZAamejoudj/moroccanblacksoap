import Image from 'next/image';
import manifest from '@/content/image-manifest.json';

type Entry = { w: number; h: number };
const MANIFEST = manifest as Record<string, Entry>;

/**
 * next/image with intrinsic dimensions from the manifest (no layout shift), AVIF/WebP and
 * responsive sizes. `priority` only for the page's LCP image.
 */
export default function Img({
  src,
  alt,
  className,
  sizes = '100vw',
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const e = MANIFEST[src] ?? { w: 1200, h: 1200 };
  return <Image src={src} alt={alt} width={e.w} height={e.h} sizes={sizes} priority={priority} quality={78} className={className} />;
}
