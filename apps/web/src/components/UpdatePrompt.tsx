import { Button } from '@regex-to-mermaid/base-ui/components/button';
import { RefreshCwIcon, WifiOffIcon } from 'lucide-react';

export interface UpdatePromptProps {
  needRefresh: boolean;
  offlineReady: boolean;
  onReload: () => void;
  onDismiss: () => void;
}

/** Presentational toast for service-worker lifecycle events. */
export function UpdatePrompt({
  needRefresh,
  offlineReady,
  onReload,
  onDismiss,
}: UpdatePromptProps) {
  if (!needRefresh && !offlineReady) {
    return null;
  }
  return (
    <output
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-3 rounded-lg border bg-popover p-3 text-sm text-popover-foreground shadow-lg"
    >
      {needRefresh ? (
        <RefreshCwIcon className="size-4 shrink-0" />
      ) : (
        <WifiOffIcon className="size-4 shrink-0" />
      )}
      <span className="flex-1">
        {needRefresh ? 'A new version is available.' : 'Ready to work offline.'}
      </span>
      {needRefresh ? (
        <Button size="sm" onClick={onReload}>
          Reload
        </Button>
      ) : null}
      <Button size="sm" variant="ghost" onClick={onDismiss}>
        Dismiss
      </Button>
    </output>
  );
}
