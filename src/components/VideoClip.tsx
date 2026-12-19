/**
 * Silent clip (the files have no audio track). `preload="none"` + poster keeps the page light:
 * the video only downloads when the visitor presses play.
 */
export default function VideoClip({
  src,
  poster,
  label,
  className = '',
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
}) {
  return (
    <video
      className={`block h-full w-full bg-[var(--color-night)] object-cover ${className}`}
      controls
      muted
      playsInline
      preload="none"
      poster={poster}
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
