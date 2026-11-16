import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Separator } from './separator.tsx';

describe('Separator', () => {
  it('renders a horizontal separator by default', () => {
    render(<Separator />);
    const separator = screen.getByRole('separator');
    expect(separator).toHaveAttribute('data-slot', 'separator');
    expect(separator).toHaveAttribute('aria-orientation', 'horizontal');
    expect(separator).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('supports vertical orientation', () => {
    render(<Separator orientation="vertical" />);
    const separator = screen.getByRole('separator');
    expect(separator).toHaveAttribute('aria-orientation', 'vertical');
    expect(separator).toHaveAttribute('data-orientation', 'vertical');
  });

  it('merges custom class names', () => {
    render(<Separator className="my-4" />);
    expect(screen.getByRole('separator')).toHaveClass('my-4', 'bg-border');
  });

  it('separates sibling content', () => {
    render(
      <div>
        <span>Blog</span>
        <Separator orientation="vertical" />
        <span>Docs</span>
      </div>,
    );
    const separator = screen.getByRole('separator');
    expect(separator.previousElementSibling).toHaveTextContent('Blog');
    expect(separator.nextElementSibling).toHaveTextContent('Docs');
  });
});
