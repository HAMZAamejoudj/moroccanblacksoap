import { useId } from 'react';

/**
 * Original geometric pattern inspired by Moroccan zellige: an eight-pointed star (two interlaced squares)
 * with linking crosses, drawn as a repeating SVG tile. Purely decorative (aria-hidden), low opacity.
 */
export function ZelligePattern({
  className = '',
  color = 'currentColor',
  opacity = 0.12,
  size = 72,
}: {
  className?: string;
  color?: string;
  opacity?: number;
  size?: number;
}) {
  const id = useId().replace(/:/g, '');
  const s = size;
  const c = s / 2;
  const r = s * 0.3; // star half-size
  const sq = (rot: number) => {
    const pts = [0, 1, 2, 3].map((k) => {
      const a = ((45 + k * 90 + rot) * Math.PI) / 180;
      return `${(c + r * Math.SQRT2 * Math.cos(a)).toFixed(2)},${(c + r * Math.SQRT2 * Math.sin(a)).toFixed(2)}`;
    });
    return pts.join(' ');
  };
  const arm = s * 0.12;
  return (
    <svg aria-hidden className={className} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={`z-${id}`} width={s} height={s} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="1" opacity={opacity}>
            <polygon points={sq(0)} />
            <polygon points={sq(45)} />
            <circle cx={c} cy={c} r={r * 0.42} />
            {/* linking crosses on the tile corners */}
            {[
              [0, 0],
              [s, 0],
              [0, s],
              [s, s],
            ].map(([x, y]) => (
              <path key={`${x}-${y}`} d={`M${x - arm} ${y}H${x + arm}M${x} ${y - arm}V${y + arm}`} />
            ))}
            <path d={`M${c} 0V${c - r * 1.41}M${c} ${s}V${c + r * 1.41}M0 ${c}H${c - r * 1.41}M${s} ${c}H${c + r * 1.41}`} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#z-${id})`} />
    </svg>
  );
}

/** Thin pattern band used as a section divider. */
export function ZelligeDivider({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`h-10 w-full text-[var(--color-accent)] ${className}`}>
      <ZelligePattern opacity={0.22} size={40} />
    </div>
  );
}
