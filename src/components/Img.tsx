import manifest from '@/content/image-manifest.json';

type Entry = { w: number; h: number; small?: string };
const MANIFEST = manifest as Record<string, Entry>;

/**
 * Plain <img> with intrinsic width/height (no layout shift), a 640px variant via srcset,
 * lazy loading by default and `priority` for the LCP image. The site is a static export,
 * so images are pre-optimised (scripts/build-image-variants.py) instead of using next/image.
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
  const entry = MANIFEST[src];
  const srcSet = entry?.small ? `${entry.small} 640w, ${src} ${entry.w}w` : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={entry?.w}
      height={entry?.h}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      className={className}
    />
  );
}
