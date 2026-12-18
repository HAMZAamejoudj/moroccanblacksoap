import { isTodo, SHOW_TODOS } from '@/lib/todo';
import type { Locale } from '@/lib/i18n';
import { Inline } from './RichText';

/**
 * Renders a content value. "TODO(HAMZA): …" values never reach visitors: in production they become the
 * localized neutral text (e.g. "On request — confirmed in your quotation"); on preview builds they show as a chip.
 */
export default function Fact({ value, lang, fallback }: { value: string; lang: Locale; fallback: string }) {
  if (isTodo(value)) {
    return SHOW_TODOS ? <span className="todo-chip">{value}</span> : <>{fallback}</>;
  }
  return <Inline text={value} lang={lang} />;
}
