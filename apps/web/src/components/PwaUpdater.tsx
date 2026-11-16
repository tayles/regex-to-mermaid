import { useRegisterSW } from 'virtual:pwa-register/react';

import { UpdatePrompt } from './UpdatePrompt.tsx';

/** Registers the Workbox service worker and surfaces update/offline events. */
export function PwaUpdater() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisterError: (error: unknown) => {
      console.error('Service worker registration failed', error);
    },
  });

  return (
    <UpdatePrompt
      needRefresh={needRefresh}
      offlineReady={offlineReady}
      onReload={() => void updateServiceWorker(true)}
      onDismiss={() => {
        setNeedRefresh(false);
        setOfflineReady(false);
      }}
    />
  );
}
