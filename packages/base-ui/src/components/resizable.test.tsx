import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './resizable.tsx';

class ResizeObserverStub {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

describe('Resizable', () => {
  beforeEach(() => {
    vi.stubGlobal('ResizeObserver', ResizeObserverStub);
    return () => {
      vi.unstubAllGlobals();
    };
  });

  it('renders the panel group, panels and handle with data-slots', () => {
    const { container } = render(
      <ResizablePanelGroup>
        <ResizablePanel defaultSize="50%">One</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize="50%">Two</ResizablePanel>
      </ResizablePanelGroup>,
    );
    const group = container.querySelector('[data-slot="resizable-panel-group"]');
    expect(group).toBeInTheDocument();
    expect(group?.querySelectorAll('[data-slot="resizable-panel"]')).toHaveLength(2);
    expect(screen.getByRole('separator')).toHaveAttribute('data-slot', 'resizable-handle');
    expect(screen.getByText('One')).toBeInTheDocument();
    expect(screen.getByText('Two')).toBeInTheDocument();
  });

  it('exposes a vertical separator for a horizontal group', () => {
    render(
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel>A</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel>B</ResizablePanel>
      </ResizablePanelGroup>,
    );
    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
  });

  it('exposes a horizontal separator for a vertical group', () => {
    render(
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel>Top</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel>Bottom</ResizablePanel>
      </ResizablePanelGroup>,
    );
    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'horizontal');
  });

  it('renders a visible grip only when withHandle is set', () => {
    render(
      <ResizablePanelGroup>
        <ResizablePanel>A</ResizablePanel>
        <ResizableHandle aria-label="Plain" />
        <ResizablePanel>B</ResizablePanel>
        <ResizableHandle withHandle aria-label="Grip" />
        <ResizablePanel>C</ResizablePanel>
      </ResizablePanelGroup>,
    );
    expect(screen.getByRole('separator', { name: 'Plain' })).toBeEmptyDOMElement();
    expect(screen.getByRole('separator', { name: 'Grip' }).firstElementChild).toBeInTheDocument();
  });

  it('marks a disabled handle as aria-disabled', () => {
    render(
      <ResizablePanelGroup>
        <ResizablePanel>A</ResizablePanel>
        <ResizableHandle disabled />
        <ResizablePanel>B</ResizablePanel>
      </ResizablePanelGroup>,
    );
    expect(screen.getByRole('separator')).toHaveAttribute('aria-disabled', 'true');
  });
});
