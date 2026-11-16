import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ScrollArea, ScrollBar } from './scroll-area.tsx';

const tags = Array.from({ length: 30 }, (_, index) => `Tag ${index + 1}`);

describe('ScrollArea', () => {
  it('renders the root and viewport slots around its children', () => {
    render(
      <ScrollArea data-testid="root" className="h-40">
        <p>Scrollable content</p>
      </ScrollArea>,
    );
    const root = screen.getByTestId('root');
    expect(root).toHaveAttribute('data-slot', 'scroll-area');
    expect(root).toHaveClass('relative', 'h-40');
    const viewport = root.querySelector('[data-slot="scroll-area-viewport"]');
    expect(viewport).toContainElement(screen.getByText('Scrollable content'));
  });

  it('renders every child item inside the viewport', () => {
    render(
      <ScrollArea className="h-40">
        {tags.map((tag) => (
          <div key={tag}>{tag}</div>
        ))}
      </ScrollArea>,
    );
    expect(screen.getByText('Tag 1')).toBeInTheDocument();
    expect(screen.getByText('Tag 30')).toBeInTheDocument();
  });

  it('lets interactive children receive focus', () => {
    render(
      <ScrollArea>
        <button type="button">Inside</button>
      </ScrollArea>,
    );
    const button = screen.getByRole('button', { name: 'Inside' });
    button.focus();
    expect(button).toHaveFocus();
  });

  it('renders ScrollBar with orientation data attributes and a thumb', () => {
    render(
      <ScrollArea data-testid="root">
        <div className="w-[800px]">Wide</div>
        <ScrollBar orientation="horizontal" keepMounted data-testid="hbar" />
      </ScrollArea>,
    );
    const bar = screen.getByTestId('hbar');
    expect(bar).toHaveAttribute('data-slot', 'scroll-area-scrollbar');
    expect(bar).toHaveAttribute('data-orientation', 'horizontal');
    expect(bar.querySelector('[data-slot="scroll-area-thumb"]')).toBeInTheDocument();
  });
});
