import { ZelligePattern } from './Zellige';
import { SHOW_TODOS } from '@/lib/todo';

/** Tasteful stand-in where no genuine photo exists yet (listed in TODO_HAMZA.md). */
export default function PhotoPlaceholder({
  name,
  note,
  color = '#5a5f52',
  className = '',
  compact = false,
}: {
  name: string;
  note: string;
  color?: string;
  className?: string;
  /** Small gallery tiles: no colour dot, note only. */
  compact?: boolean;
}) {
  return (
    <div role="img" aria-label={`${name} — ${note}`} className={`relative flex items-end overflow-hidden bg-[var(--color-tint)] ${className}`}>
      <div className="absolute inset-0 text-[var(--color-ink)]">
        <ZelligePattern opacity={0.14} size={56} />
      </div>
      {compact ? null : <span aria-hidden className="absolute start-6 top-6 size-10 rounded-full ring-4 ring-[var(--color-surface)]" style={{ background: color }} />}
      <div className={`relative ${compact ? 'p-3 md:p-5' : 'p-6'}`}>
        {compact ? null : <p className="display text-[1.6rem] leading-tight">{name}</p>}
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          {note}
          {SHOW_TODOS ? <span className="todo-chip ms-2">TODO(HAMZA): photo</span> : null}
        </p>
      </div>
    </div>
  );
}
