import { useApplyTheme } from '@regex-to-mermaid/shared-features/theme';
import { createRootRoute, Outlet } from '@tanstack/react-router';
import { lazy, Suspense } from 'react';

import { DocumentHead } from '../components/DocumentHead.tsx';
import { Header } from '../components/Header.tsx';
import { NotFound } from '../components/NotFound.tsx';
import { NOT_FOUND_TITLE } from '../lib/site.ts';

const Devtools = import.meta.env.DEV
  ? lazy(async () => {
      const { TanStackRouterDevtools } = await import('@tanstack/react-router-devtools');
      return { default: () => <TanStackRouterDevtools position="bottom-right" /> };
    })
  : null;

function RootLayout() {
  useApplyTheme();
  return (
    <>
      <DocumentHead />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex flex-1 overflow-auto outline-none">
        <Outlet />
      </main>
      {Devtools ? (
        <Suspense fallback={null}>
          <Devtools />
        </Suspense>
      ) : null}
    </>
  );
}

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
  head: () => ({ meta: [{ title: NOT_FOUND_TITLE }] }),
});
