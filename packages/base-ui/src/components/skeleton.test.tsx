import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Skeleton } from './skeleton.tsx';

describe('Skeleton', () => {
  it('renders a placeholder div with data-slot', () => {
    render(<Skeleton data-testid="skeleton" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton.tagName).toBe('DIV');
    expect(skeleton).toHaveAttribute('data-slot', 'skeleton');
  });

  it('applies the pulse animation and merges custom classes', () => {
    render(<Skeleton data-testid="skeleton" className="h-4 w-32" />);
    expect(screen.getByTestId('skeleton')).toHaveClass('animate-pulse', 'h-4', 'w-32');
  });

  it('forwards accessibility attributes', () => {
    render(<Skeleton role="status" aria-label="Loading profile" />);
    expect(screen.getByRole('status', { name: 'Loading profile' })).toBeInTheDocument();
  });

  it('composes multiple skeletons', () => {
    render(
      <div data-testid="card">
        <Skeleton className="size-10 rounded-full" />
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-24" />
      </div>,
    );
    expect(screen.getByTestId('card').querySelectorAll('[data-slot="skeleton"]')).toHaveLength(3);
  });
});
