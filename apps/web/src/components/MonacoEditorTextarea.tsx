import { useTheme } from '@regex-to-mermaid/shared-features/theme';
import type * as Monaco from 'monaco-editor/editor.js';
import { useCallback, useRef, useState } from 'react';

import { MONACO_THEMES } from '../lib/monaco-languages/monaco-utils.ts';
import { MonacoEditor } from './MonacoEditor.tsx';

interface MonacoEditorTextareaProps {
  value: string;
  onChange?: ((value: string) => void) | undefined;
  onPaste?: ((value: string) => void) | undefined;
  language?: string;
  minLines?: number;
  maxLines?: number;
  placeholder?: string;
  readOnly?: boolean;
  autoFocus?: boolean;
  fontSize?: number;
  ariaLabel?: string;
}

const TEXTAREA_OPTIONS: Monaco.editor.IStandaloneEditorConstructionOptions = {
  tabFocusMode: true,
  scrollBeyondLastColumn: 0,
  snippetSuggestions: 'none',
  scrollBeyondLastLine: false,
  overviewRulerLanes: 0,
  quickSuggestions: false,
  suggest: { showWords: false, showFields: false, showFunctions: false },
  glyphMargin: false,
  lineDecorationsWidth: 6,
  folding: false,
  fixedOverflowWidgets: true,
  acceptSuggestionOnEnter: 'on',
  roundedSelection: false,
  wordBasedSuggestions: 'off',
  wordWrap: 'on',
  overviewRulerBorder: false,
  lineNumbers: 'off',
  lineNumbersMinChars: 0,
};

/** A Monaco editor that behaves like an auto-growing textarea inside an input group. */
export function MonacoEditorTextarea({
  minLines = 1,
  maxLines = 5,
  fontSize = 16,
  ...props
}: MonacoEditorTextareaProps) {
  const { resolved } = useTheme();
  const editorRef = useRef<Monaco.editor.IStandaloneCodeEditor | null>(null);
  const [lineCount, setLineCount] = useState(minLines);
  const [lineHeight, setLineHeight] = useState(24);

  const handleEditorLoaded = useCallback(
    (instance: Monaco.editor.IStandaloneCodeEditor, monaco: typeof Monaco) => {
      editorRef.current = instance;
      const height = instance.getOption(monaco.editor.EditorOption.lineHeight);
      setLineHeight(height);
      const update = (): void => setLineCount(instance.getContentHeight() / height);
      instance.onDidContentSizeChange(update);
      update();
    },
    [],
  );

  const height = Math.min(maxLines, Math.max(minLines, lineCount)) * lineHeight;

  return (
    <div
      data-slot="input-group-control"
      style={{ height: `${height}px`, minHeight: `${height}px` }}
      className="my-1 flex-1 overflow-hidden rounded-none border-0 bg-transparent shadow-none"
    >
      <MonacoEditor
        {...props}
        onEditorLoaded={handleEditorLoaded}
        height="100%"
        fontSize={fontSize}
        lineNumbers="off"
        minimap={false}
        scrollbar={lineCount > maxLines}
        theme={MONACO_THEMES[resolved]}
        options={TEXTAREA_OPTIONS}
      />
    </div>
  );
}
