import { createRouter, type RouterHistory } from '@tanstack/react-router';

import { NotFound } from './components/NotFound.tsx';
import { routeTree } from './routeTree.gen.ts';

/** GitHub Pages serves a folder per page, so every URL ends in `/` (matches the static HTML). */
export function createAppRouter(history?: RouterHistory) {
  return createRouter({
    routeTree,
    basepath: import.meta.env.BASE_URL,
    trailingSlash: 'always',
    ...(history ? { history } : {}),
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    scrollRestoration: true,
    defaultNotFoundComponent: NotFound,
  });
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof createAppRouter>;
  }
}
