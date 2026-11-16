import type * as Monaco from 'monaco-editor/editor.js';
import { lazy, Suspense } from 'react';

export interface MonacoEditorProps {
  value: string;
  onChange?: ((value: string) => void) | undefined;
  /** Receives the whole editor value after a paste. */
  onPaste?: ((value: string) => void) | undefined;
  onEditorLoaded?:
    | ((editor: Monaco.editor.IStandaloneCodeEditor, monaco: typeof Monaco) => void)
    | undefined;
  language?: string;
  height?: string;
  fontSize?: number;
  lineNumbers?: 'on' | 'off';
  readOnly?: boolean;
  minimap?: boolean;
  scrollbar?: boolean;
  theme?: string;
  placeholder?: string;
  autoFocus?: boolean;
  ariaLabel?: string;
  options?: Monaco.editor.IStandaloneEditorConstructionOptions;
}

const MonacoEditorImpl = lazy(() => import('./MonacoEditorImpl.tsx'));

/** Monaco editor, code-split: Monaco itself only downloads when an editor renders. */
export function MonacoEditor(props: MonacoEditorProps) {
  return (
    <Suspense
      fallback={
        <div className="flex size-full items-center justify-center text-sm text-muted-foreground">
          Loading...
        </div>
      }
    >
      <MonacoEditorImpl {...props} />
    </Suspense>
  );
}
