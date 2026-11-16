import { Button } from '@regex-to-mermaid/base-ui/components/button';
import { Checkbox } from '@regex-to-mermaid/base-ui/components/checkbox';
import { Label } from '@regex-to-mermaid/base-ui/components/label';
import { DownloadIcon, ExternalLinkIcon, MinusIcon, PlusIcon, RefreshCwIcon } from 'lucide-react';
import type { Mermaid } from 'mermaid';
import { type MouseEvent, type WheelEvent, useEffect, useId, useRef, useState } from 'react';

import { mermaidLiveUrl } from '../lib/share-url.ts';

const MIN_ZOOM = 0.1;
const MAX_ZOOM = 10;
const ZOOM_STEP = 0.5;

let mermaidPromise: Promise<Mermaid> | null = null;

/** Mermaid is large: load and initialise it once, on first render of a diagram. */
function loadMermaid(): Promise<Mermaid> {
  mermaidPromise ??= import('mermaid').then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'default',
      themeVariables: { fontSize: '16px' },
      securityLevel: 'strict',
    });
    return mermaid;
  });
  return mermaidPromise;
}

function download(url: string, filename: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
}

function renderError(container: HTMLElement, error: unknown): void {
  const wrapper = document.createElement('div');
  wrapper.className = 'p-4 text-red-500';
  const title = document.createElement('p');
  title.className = 'font-semibold';
  title.textContent = 'Error rendering diagram';
  const message = document.createElement('p');
  message.className = 'mt-2 text-sm';
  message.textContent = error instanceof Error ? error.message : 'Unknown error';
  wrapper.append(title, message);
  container.replaceChildren(wrapper);
}

interface DiagramViewerProps {
  code: string;
  disabled?: boolean;
  showCode: boolean;
  onShowCodeChange: (show: boolean) => void;
}

export function DiagramViewer({
  code,
  disabled = false,
  showCode,
  onShowCodeChange,
}: DiagramViewerProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const idPrefix = useId().replaceAll(':', '');
  const showCodeId = `${idPrefix}-show-code`;

  const hasCode = code.trim() !== '';

  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;
    if (!container) {
      return;
    }
    if (!hasCode) {
      container.replaceChildren();
      return;
    }
    const render = async (): Promise<void> => {
      try {
        const mermaid = await loadMermaid();
        const { svg } = await mermaid.render(`mermaid-${idPrefix}-${Date.now()}`, code);
        if (!cancelled) {
          container.innerHTML = svg;
        }
      } catch (error) {
        console.error('Error rendering mermaid diagram', error);
        if (!cancelled) {
          renderError(container, error);
        }
      }
    };
    void render();
    return () => {
      cancelled = true;
    };
  }, [code, hasCode, idPrefix]);

  // React's onWheel is passive, so block page scrolling with a native listener.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) {
      return;
    }
    const preventScroll = (event: globalThis.WheelEvent): void => event.preventDefault();
    wrapper.addEventListener('wheel', preventScroll, { passive: false });
    return () => wrapper.removeEventListener('wheel', preventScroll);
  }, []);

  const clampZoom = (value: number): number => Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, value));

  const handleWheel = (event: WheelEvent): void => {
    event.stopPropagation();
    setZoom((prev) => clampZoom(prev + (event.deltaY > 0 ? -0.1 : 0.1)));
  };

  const handleMouseDown = (event: MouseEvent): void => {
    event.preventDefault();
    setIsDragging(true);
    setDragStart({ x: event.clientX - pan.x, y: event.clientY - pan.y });
  };

  const handleMouseMove = (event: MouseEvent): void => {
    if (!isDragging) {
      return;
    }
    event.preventDefault();
    setPan({ x: event.clientX - dragStart.x, y: event.clientY - dragStart.y });
  };

  const stopDragging = (): void => setIsDragging(false);

  const currentSvg = (): SVGSVGElement | null => containerRef.current?.querySelector('svg') ?? null;

  const handleSaveAsSvg = (): void => {
    const svg = currentSvg();
    if (!svg) {
      return;
    }
    const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    download(url, 'regex-diagram.svg');
    URL.revokeObjectURL(url);
  };

  const handleSaveAsPng = (): void => {
    const svg = currentSvg();
    if (!svg) {
      return;
    }
    const rect = svg.getBoundingClientRect();
    const width = rect.width || Number.parseFloat(svg.getAttribute('width') ?? '800');
    const height = rect.height || Number.parseFloat(svg.getAttribute('height') ?? '600');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }
    const scale = 2;
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.scale(scale, scale);
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, width, height);

    const img = new Image();
    img.addEventListener('load', () => {
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob((blob) => {
        if (!blob) {
          return;
        }
        const url = URL.createObjectURL(blob);
        download(url, 'regex-diagram.png');
        URL.revokeObjectURL(url);
      }, 'image/png');
    });
    img.addEventListener('error', (error) => {
      console.error('Failed to load SVG for PNG export', error);
    });
    // A data URL (not a blob URL) keeps the canvas untainted.
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  };

  const isResetDisabled = zoom === 1 && pan.x === 0 && pan.y === 0;

  return (
    <div className="flex size-full flex-col">
      <div className="mb-2 flex flex-col flex-wrap justify-end gap-2 sm:flex-row sm:items-center">
        <h2 className="flex-1 text-sm font-medium text-foreground select-none">Diagram</h2>
        <div className="flex cursor-pointer items-center gap-2">
          <Checkbox
            id={showCodeId}
            checked={showCode}
            onCheckedChange={(checked) => onShowCodeChange(checked)}
            disabled={disabled}
          />
          <Label htmlFor={showCodeId} className="cursor-pointer text-sm font-normal select-none">
            Show Code
          </Label>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleSaveAsSvg}
          disabled={disabled}
          title="Save as SVG"
        >
          <DownloadIcon />
          SVG
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleSaveAsPng}
          disabled={disabled}
          title="Save as PNG"
        >
          <DownloadIcon />
          PNG
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.open(mermaidLiveUrl(code), '_blank', 'noopener,noreferrer')}
          disabled={disabled}
        >
          <ExternalLinkIcon />
          Open in Mermaid Live
        </Button>
      </div>
      <div className="relative min-h-[300px] flex-1 overflow-hidden rounded-lg border border-border bg-background">
        {hasCode ? (
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setZoom((prev) => clampZoom(prev + ZOOM_STEP))}
              disabled={zoom >= MAX_ZOOM}
              aria-label="Zoom in"
              title="Zoom in"
            >
              <PlusIcon />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setZoom((prev) => clampZoom(prev - ZOOM_STEP))}
              disabled={zoom <= MIN_ZOOM}
              aria-label="Zoom out"
              title="Zoom out"
            >
              <MinusIcon />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              disabled={isResetDisabled}
              aria-label="Reset view"
              title="Reset view"
            >
              <RefreshCwIcon />
            </Button>
          </div>
        ) : null}

        <div className="pointer-events-none absolute top-4 left-4 z-10 rounded border border-border bg-card px-2 py-1 text-xs text-muted-foreground select-none">
          {Math.round(zoom * 100)}%
        </div>

        {/* Pan & zoom surface: pointer-only affordance, the buttons above cover keyboard users. */}
        <div
          ref={wrapperRef}
          role="presentation"
          className="absolute size-full cursor-grab overflow-hidden active:cursor-grabbing"
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
        >
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center',
              transition: isDragging ? 'none' : 'transform 0.1s ease-out',
            }}
            className="flex h-full items-center justify-center p-6"
          >
            <div
              ref={containerRef}
              data-testid="mermaid-diagram"
              className="mermaid-diagram flex size-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
