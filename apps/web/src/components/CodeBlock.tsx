import { Button } from '@regex-to-mermaid/base-ui/components/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@regex-to-mermaid/base-ui/components/tooltip';
import { useTheme } from '@regex-to-mermaid/shared-features/theme';
import { cn } from 'cn';
import { CheckIcon, CopyIcon } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef } from 'react';

import { MONACO_THEMES } from '../lib/monaco-languages/monaco-utils.ts';
import { useCopyToClipboard } from '../lib/use-copy-to-clipboard.ts';

interface CodeBlockProps {
  children: string;
  language?: string;
  showCopyButton?: boolean;
  wordWrap?: boolean;
}

/** Read-only code sample, syntax-highlighted by Monaco's colorizer once Monaco has loaded. */
export function CodeBlock({
  children,
  language = 'shell',
  showCopyButton = true,
  wordWrap = false,
}: CodeBlockProps) {
  const codeRef = useRef<HTMLPreElement>(null);
  const { copied, copy } = useCopyToClipboard();
  const { resolved } = useTheme();

  // The <pre> is owned by this effect (Monaco rewrites its markup), not by React.
  useLayoutEffect(() => {
    if (codeRef.current) {
      codeRef.current.textContent = children;
    }
  }, [children]);

  useEffect(() => {
    let cancelled = false;
    const element = codeRef.current;
    if (!element) {
      return;
    }
    const colorize = async (): Promise<void> => {
      const { monaco } = await import('../lib/monaco.ts');
      if (!cancelled) {
        element.textContent = children;
        await monaco.editor.colorizeElement(element, { theme: MONACO_THEMES[resolved] });
      }
    };
    void colorize();
    return () => {
      cancelled = true;
    };
  }, [children, resolved]);

  return (
    <div className="group relative rounded-md bg-muted dark:border dark:border-border dark:bg-[#0d1117]">
      {showCopyButton ? (
        <Tooltip open={copied}>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-3 right-3 z-10"
                aria-label="Copy to clipboard"
                onClick={() => void copy(children)}
              />
            }
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
          </TooltipTrigger>
          <TooltipContent side="left">Copied!</TooltipContent>
        </Tooltip>
      ) : null}
      {/* Long lines scroll horizontally, so the block must be reachable by keyboard. */}
      <pre
        ref={codeRef}
        data-lang={language}
        aria-label="Code sample"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollable region
        tabIndex={0}
        className={cn(
          'relative m-0 overflow-x-auto p-4 font-mono text-sm leading-6 text-foreground',
          wordWrap ? 'whitespace-pre-wrap' : 'whitespace-pre',
        )}
      />
    </div>
  );
}
