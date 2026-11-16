import { createFileRoute } from '@tanstack/react-router';

import { pageHead, pageMeta } from '../lib/site.ts';

export const Route = createFileRoute('/_editor/')({
  head: () => pageHead(pageMeta('/')),
});
