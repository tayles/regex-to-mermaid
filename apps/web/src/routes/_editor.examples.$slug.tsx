import { createFileRoute, notFound } from '@tanstack/react-router';

import { findExample } from '../lib/example-patterns.ts';
import { examplePageMeta, pageHead } from '../lib/site.ts';
import { useEditorStore } from '../store/editor-store.ts';

/** Opens an example in the editor; the URL stays on the example until the user edits it. */
export const Route = createFileRoute('/_editor/examples/$slug')({
  loader: ({ params }) => {
    const example = findExample(params.slug);
    if (!example) {
      throw notFound();
    }
    useEditorStore.getState().loadExample(example.pattern);
    return { slug: example.slug };
  },
  head: ({ loaderData }) => pageHead(loaderData ? examplePageMeta(loaderData.slug) : undefined),
});
