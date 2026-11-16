import { Button } from '@regex-to-mermaid/base-ui/components/button';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@regex-to-mermaid/base-ui/components/resizable';
import { SidebarProvider, useSidebar } from '@regex-to-mermaid/base-ui/components/sidebar';
import { useIsMobile } from '@regex-to-mermaid/base-ui/hooks/use-mobile';
import { regexToMermaid } from '@regex-to-mermaid/core';
import { BookOpenIcon, RotateCcwIcon } from 'lucide-react';
import { useMemo, useState } from 'react';

import { flagsToString } from '../lib/regex-flags.ts';
import { isDefaultState, useEditorStore } from '../store/editor-store.ts';
import { AISummary } from './AISummary.tsx';
import { DiagramViewer } from './DiagramViewer.tsx';
import { DirectionSelector } from './DirectionSelector.tsx';
import { ExamplesSidebar } from './ExamplesSidebar.tsx';
import { FlavorSelector } from './FlavorSelector.tsx';
import { MermaidCodePanel } from './MermaidCodePanel.tsx';
import { RegexInputPanel } from './RegexInputPanel.tsx';
import { ShareButton } from './ShareButton.tsx';
import { ThemeSelector } from './ThemeSelector.tsx';

/** Mermaid labels are double-quoted strings; keep error text from breaking out of them. */
const escapeLabel = (text: string): string => text.replaceAll('"', '#quot;');

export function errorDiagram(message: string): string {
  return `graph TD
  A["Error converting regex"]
  B["${escapeLabel(message)}"]

  A --> B

  classDef default fill:#fdd,color:#f00,stroke:#f00,stroke-width:2px;
`;
}

export const EMPTY_DIAGRAM = `graph TD
  A["Ready"]
  B["Enter a regex above to get started!"]

  A --> B

  classDef default fill:#C5E1A5,stroke:#7CB342;
`;

function ViewExamplesButton({ highlight }: { highlight: boolean }) {
  const { toggleSidebar, open, openMobile, isMobile } = useSidebar();
  const isOpen = isMobile ? openMobile : open;
  return (
    <Button
      variant={isOpen ? 'default' : 'ghost'}
      size="sm"
      onClick={toggleSidebar}
      className={highlight ? 'ring-4 ring-accent' : undefined}
      aria-expanded={isOpen}
    >
      <BookOpenIcon />
      View Examples
    </Button>
  );
}

export function LiveRegexEditor() {
  const regexInput = useEditorStore((state) => state.regexInput);
  const flavor = useEditorStore((state) => state.flavor);
  const theme = useEditorStore((state) => state.theme);
  const direction = useEditorStore((state) => state.direction);
  const flags = useEditorStore((state) => state.flags);
  const setRegexInput = useEditorStore((state) => state.setRegexInput);
  const setRegexInputWithParsing = useEditorStore((state) => state.setRegexInputWithParsing);
  const setFlavor = useEditorStore((state) => state.setFlavor);
  const setTheme = useEditorStore((state) => state.setTheme);
  const setDirection = useEditorStore((state) => state.setDirection);
  const reset = useEditorStore((state) => state.reset);
  const isResetDisabled = useEditorStore(isDefaultState);
  const [showCode, setShowCode] = useState(true);
  // The code panel only fits beside the diagram on wider screens.
  const isMobile = useIsMobile();
  const showCodePanel = showCode && !isMobile;

  const flagsString = flagsToString(flags);

  const { code, hasError } = useMemo(() => {
    if (regexInput === '') {
      return { code: EMPTY_DIAGRAM, hasError: false };
    }
    try {
      return {
        code: regexToMermaid(new RegExp(regexInput, flagsString), { direction, flavor, theme }),
        hasError: false,
      };
    } catch (error) {
      return {
        code: errorDiagram(error instanceof Error ? error.message : String(error)),
        hasError: true,
      };
    }
  }, [regexInput, flagsString, direction, flavor, theme]);

  const noInput = regexInput.trim() === '';
  const disabled = noInput || hasError;

  return (
    <SidebarProvider defaultOpen={false} className="min-h-0">
      <ExamplesSidebar onExampleSelected={setRegexInputWithParsing} />
      <div className="flex min-h-full w-full flex-col gap-4 bg-slate-100 p-3 md:gap-6 md:p-4 dark:bg-background">
        <h1 className="sr-only">Regex to Mermaid Visualizer</h1>
        <div className="flex flex-col flex-wrap gap-4 lg:flex-row">
          <div className="max-w-full flex-1 lg:min-w-1/3">
            <RegexInputPanel value={regexInput} onChange={setRegexInput} />
          </div>
          <div className="flex shrink-0 flex-wrap gap-4 lg:flex-nowrap">
            <FlavorSelector value={flavor} onChange={setFlavor} disabled={noInput} />
            <DirectionSelector value={direction} onChange={setDirection} disabled={noInput} />
            <ThemeSelector value={theme} onChange={setTheme} disabled={noInput} />
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-stretch justify-between gap-3 lg:flex-row">
          <div className="w-full min-w-0 sm:flex-1">
            <AISummary regexPattern={regexInput} flags={flagsString} />
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <ViewExamplesButton highlight={noInput} />
            <ShareButton />
            <Button variant="outline" size="sm" onClick={reset} disabled={isResetDisabled}>
              <RotateCcwIcon />
              Reset
            </Button>
          </div>
        </div>

        <ResizablePanelGroup orientation="horizontal" className="min-h-[400px] flex-1 gap-2">
          {showCodePanel ? (
            <>
              <ResizablePanel id="code" defaultSize="30%" minSize="15%">
                <MermaidCodePanel code={code} disabled={disabled} />
              </ResizablePanel>
              <ResizableHandle withHandle />
            </>
          ) : null}
          <ResizablePanel id="diagram" defaultSize={showCodePanel ? '70%' : '100%'} minSize="15%">
            <DiagramViewer
              key={direction}
              code={code}
              disabled={disabled}
              showCode={showCode}
              onShowCodeChange={setShowCode}
            />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </SidebarProvider>
  );
}
