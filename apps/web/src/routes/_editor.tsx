import { createFileRoute, Outlet, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

import { LiveRegexEditor } from '../components/LiveRegexEditor.tsx';
import { markEditorNavigation } from '../lib/editor-navigation.ts';
import { toVisParams } from '../lib/share-url.ts';
import { useEditorStore } from '../store/editor-store.ts';

/**
 * Pathless layout shared by `/`, `/examples/$slug` and the `/vis/…` share links, so the
 * editor stays mounted while every edit rewrites the URL into a share link.
 */
function EditorLayout() {
  const navigate = useNavigate();

  useEffect(
    () =>
      useEditorStore.setUrlSync((snapshot) => {
        const params = toVisParams(snapshot);
        markEditorNavigation(params);
        void navigate({
          to: '/vis/$flavor/$theme/$direction/$regex/',
          params: { ...params },
          replace: true,
          resetScroll: false,
        });
      }),
    [navigate],
  );

  return (
    <>
      <LiveRegexEditor />
      <Outlet />
    </>
  );
}

export const Route = createFileRoute('/_editor')({
  component: EditorLayout,
});
