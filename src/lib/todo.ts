/** Placeholders for facts the owner must confirm. Search the codebase for "TODO(HAMZA)". */
export const TODO_PREFIX = 'TODO(HAMZA)';

export function isTodo(value: string | null | undefined): boolean {
  return typeof value === 'string' && value.trimStart().startsWith(TODO_PREFIX);
}

/** Preview builds (Vercel preview / local review) show the raw TODO text highlighted. */
export const SHOW_TODOS = process.env.NEXT_PUBLIC_SHOW_TODOS === '1';
