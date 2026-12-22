import Img from './Img';

/**
 * Full-width opening of a page: the photograph sits on the end side and dissolves into the black ground,
 * so the headline always stands on plain black. Mirrors itself in Arabic. On phones the photo comes first.
 */
export default function CinematicHero({
  image,
  alt,
  video,
  position = 'object-center',
  tall = false,
  top,
  children,
  caption,
}: {
  image: string;
  alt: string;
  /** Optional silent loop, e.g. '/video/hero.mp4' — plays over the photo, which stays as the poster. */
  video?: string | null;
  position?: string;
  tall?: boolean;
  /** Breadcrumbs */
  top?: React.ReactNode;
  children: React.ReactNode;
  caption?: string;
}) {
  const media = `absolute inset-0 h-full w-full object-cover ${position}`;
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--color-line)]">
      <div className="relative h-[58vw] max-h-[26rem] w-full lg:absolute lg:inset-y-0 lg:end-0 lg:h-full lg:max-h-none lg:w-[60%]">
        <Img src={image} alt={alt} priority sizes="(min-width: 1024px) 60vw, 100vw" className={media} />
        {video ? (
          <video className={`hero-loop ${media}`} autoPlay muted loop playsInline preload="metadata" aria-hidden tabIndex={-1}>
            <source src={video} type="video/mp4" />
          </video>
        ) : null}
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[var(--color-bg)] via-[rgb(12_12_13/0.1)] to-transparent lg:hidden" />
        <div aria-hidden className="absolute inset-0 hidden bg-linear-to-r from-[var(--color-bg)] via-[rgb(12_12_13/0.5)] via-45% to-transparent to-80% lg:block rtl:bg-linear-to-l" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-1/3 bg-linear-to-t from-[rgb(12_12_13/0.75)] to-transparent lg:block" />
      </div>
      <div className={`container-site relative flex flex-col pb-14 lg:pb-16 ${tall ? 'lg:min-h-[min(46rem,calc(100svh-4.5rem))]' : 'lg:min-h-[36rem]'}`}>
        {top ? <div className="pt-6 lg:pt-8">{top}</div> : null}
        <div className={`flex flex-1 flex-col justify-center ${top ? 'pt-8 lg:py-12' : 'pt-6 lg:py-16'}`}>
          <div className="lg:w-[54%]">{children}</div>
        </div>
        {caption ? <p className="mt-8 text-sm text-[var(--color-muted)] lg:absolute lg:end-10 lg:bottom-6 lg:mt-0 lg:text-[var(--color-ink)]">{caption}</p> : null}
      </div>
    </section>
  );
}
