import type { VisParams } from './share-url.ts';

/**
 * Share links the editor itself produced (it rewrites the URL on every edit, with
 * `replace`, so these never become history entries). The `/vis/…` route loader skips
 * hydrating from them: the router may run a loader again after later keystrokes, and an
 * older URL must never overwrite newer editor state.
 */
const MAX_TRACKED = 500;
const produced = new Set<string>();

export const visKey = (params: VisParams): string =>
  [params.flavor, params.theme, params.direction, params.regex].join('/');

export function markEditorNavigation(params: VisParams): void {
  const key = visKey(params);
  produced.delete(key);
  produced.add(key);
  if (produced.size > MAX_TRACKED) {
    const [oldest] = produced;
    if (oldest !== undefined) {
      produced.delete(oldest);
    }
  }
}

/** True when the URL came from an edit in this tab rather than an opened share link. */
export function isEditorNavigation(params: VisParams): boolean {
  return produced.has(visKey(params));
}
