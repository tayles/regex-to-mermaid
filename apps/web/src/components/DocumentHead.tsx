import { useRouterState } from '@tanstack/react-router';
import { useEffect } from 'react';

/**
 * Keeps `<title>` and the description meta in sync with the deepest matched route's
 * `head()` on client-side navigation. The initial values are baked into each page's
 * static HTML at build time (see `build/static-pages.ts`), so this only updates existing tags.
 */
export function DocumentHead() {
  const meta = useRouterState({
    select: (state) => state.matches.flatMap((match) => match.meta ?? []),
  });

  const title = meta.findLast((tag) => tag?.title)?.title;
  const description = meta.findLast((tag) => tag?.name === 'description')?.content;

  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);

  useEffect(() => {
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }
  }, [description]);

  return null;
}
