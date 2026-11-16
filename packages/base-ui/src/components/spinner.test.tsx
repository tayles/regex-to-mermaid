import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Spinner } from './spinner.tsx';

describe('Spinner', () => {
  it('renders a status with an accessible loading label', () => {
    render(<Spinner />);
    const spinner = screen.getByRole('status', { name: 'Loading' });
    expect(spinner).toHaveAttribute('data-slot', 'spinner');
  });

  it('animates by default and merges custom classes', () => {
    render(<Spinner className="size-8" />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveClass('animate-spin');
    expect(spinner).toHaveClass('size-8');
  });

  it('allows overriding the accessible label', () => {
    render(<Spinner aria-label="Saving changes" />);
    expect(screen.getByRole('status', { name: 'Saving changes' })).toBeInTheDocument();
  });
});
