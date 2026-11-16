import { TooltipProvider } from '@regex-to-mermaid/base-ui/components/tooltip';
import { RouterProvider } from '@tanstack/react-router';
import { useState } from 'react';

import { PwaUpdater } from './components/PwaUpdater.tsx';
import { createAppRouter } from './router.tsx';

export function App() {
  const [router] = useState(() => createAppRouter());

  return (
    <TooltipProvider>
      <RouterProvider router={router} />
      {import.meta.env.PROD ? <PwaUpdater /> : null}
    </TooltipProvider>
  );
}
