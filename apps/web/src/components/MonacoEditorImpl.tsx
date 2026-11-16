import { Editor } from '@monaco-editor/react';
import type * as Monaco from 'monaco-editor/editor.js';
import { useEffect, useLayoutEffect, useRef } from 'react';

import { monaco } from '../lib/monaco.ts';
import type { MonacoEditorProps } from './MonacoEditor.tsx';
import { MonacoPlaceholderWidget } from './MonacoPlaceholderWidget.ts';

const NO_OPTIONS: Monaco.editor.IStandaloneEditorConstructionOptions = {};

/** The real editor. Loaded lazily through `MonacoEditor` so Monaco is code-split. */
export default function MonacoEditorImpl({
  value,
  onChange,
  onPaste,
  onEditorLoaded,
  language = 'plaintext',
  height = '400px',
  fontSize = 14,
  lineNumbers = 'on',
  readOnly = false,
  minimap = true,
  scrollbar = true,
  theme = 'vs',
  placeholder = '',
  autoFocus = false,
  ariaLabel,
  options = NO_OPTIONS,
}: MonacoEditorProps) {
  const placeholderRef = useRef<MonacoPlaceholderWidget | null>(null);
  const onPasteRef = useRef(onPaste);
  useLayoutEffect(() => {
    onPasteRef.current = onPaste;
  }, [onPaste]);

  useEffect(
    () => () => {
      placeholderRef.current?.dispose();
    },
    [],
  );

  const handleMount = (editor: Monaco.editor.IStandaloneCodeEditor): void => {
    onEditorLoaded?.(editor, monaco);

    // Keep the editor feeling like an input: no find widget, suggestions or command palette.
    // oxlint-disable-next-line no-bitwise
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyF, () => {});
    // oxlint-disable-next-line no-bitwise
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Space, () => {});
    editor.addCommand(monaco.KeyCode.F1, () => {});

    editor.onDidPaste(() => {
      const model = editor.getModel();
      if (model && onPasteRef.current) {
        onPasteRef.current(model.getValue());
      }
    });

    if (placeholder) {
      placeholderRef.current = new MonacoPlaceholderWidget(placeholder, editor, monaco);
    }
    if (autoFocus) {
      editor.focus();
    }
  };

  const editorOptions: Monaco.editor.IStandaloneEditorConstructionOptions = {
    fontSize,
    lineNumbers,
    readOnly,
    minimap: { enabled: minimap },
    scrollbar: {
      vertical: scrollbar ? 'auto' : 'hidden',
      horizontal: scrollbar ? 'auto' : 'hidden',
      useShadows: false,
    },
    automaticLayout: true,
    wordWrap: 'off',
    renderLineHighlight: 'none',
    links: false,
    contextmenu: false,
    hideCursorInOverviewRuler: true,
    ...(ariaLabel ? { ariaLabel } : {}),
    ...options,
  };

  return (
    <Editor
      height={height}
      defaultLanguage={language}
      value={value}
      theme={theme}
      onMount={handleMount}
      onChange={(next) => onChange?.(next ?? '')}
      options={editorOptions}
      loading={<MonacoLoading />}
    />
  );
}

export function MonacoLoading() {
  return (
    <div className="flex size-full items-center justify-center text-sm text-muted-foreground">
      Loading...
    </div>
  );
}
