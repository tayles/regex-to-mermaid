import { createFileRoute } from '@tanstack/react-router';

import { isEditorNavigation } from '../lib/editor-navigation.ts';
import { fromVisParams } from '../lib/share-url.ts';
import { SITE_NAME } from '../lib/site.ts';
import { useEditorStore } from '../store/editor-store.ts';

/**
 * Share link: `/vis/<flavor>/<theme>/<direction>/<deflated pattern + flags>`. Opening one
 * restores the editor; invalid links fall back to the last saved state.
 */
export const Route = createFileRoute('/_editor/vis/$flavor/$theme/$direction/$regex')({
  loader: ({ params }) => {
    if (isEditorNavigation(params)) {
      return;
    }
    const snapshot = fromVisParams(params);
    if (snapshot) {
      useEditorStore.getState().hydrate(snapshot);
    }
  },
  head: () => ({
    meta: [{ title: `Shared regex | ${SITE_NAME}` }, { name: 'robots', content: 'noindex' }],
  }),
});
