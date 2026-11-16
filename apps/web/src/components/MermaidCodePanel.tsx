import { Button } from '@regex-to-mermaid/base-ui/components/button';
import { useTheme } from '@regex-to-mermaid/shared-features/theme';
import { CheckIcon, CopyIcon } from 'lucide-react';

import { MONACO_THEMES } from '../lib/monaco-languages/monaco-utils.ts';
import { useCopyToClipboard } from '../lib/use-copy-to-clipboard.ts';
import { MonacoEditor } from './MonacoEditor.tsx';

interface MermaidCodePanelProps {
  code: string;
  disabled?: boolean;
}

export function MermaidCodePanel({ code, disabled = false }: MermaidCodePanelProps) {
  const { copied, copy } = useCopyToClipboard();
  const { resolved } = useTheme();

  return (
    <div className="flex size-full flex-col">
      <div className="mb-2 flex items-center justify-between">
        <h2 id="mermaid-code-label" className="text-sm font-medium text-foreground select-none">
          Mermaid Code
        </h2>
        <Button variant="outline" size="sm" onClick={() => void copy(code)} disabled={disabled}>
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
      <div
        id="mermaid-code"
        className="mermaid-code min-h-0 flex-1 overflow-hidden rounded-lg border border-border bg-card"
      >
        <MonacoEditor
          value={code}
          language="mermaid"
          height="100%"
          fontSize={12}
          readOnly
          minimap={false}
          theme={MONACO_THEMES[resolved]}
          ariaLabel="Mermaid code"
          options={{ wordWrap: 'off', folding: false }}
        />
      </div>
    </div>
  );
}
