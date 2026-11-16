import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Progress, ProgressLabel, ProgressValue } from './progress.tsx';

describe('Progress', () => {
  it('renders a progressbar with the current value', () => {
    render(<Progress value={40} aria-label="Upload" />);
    const progress = screen.getByRole('progressbar', { name: 'Upload' });
    expect(progress).toHaveAttribute('data-slot', 'progress');
    expect(progress).toHaveAttribute('aria-valuenow', '40');
    expect(progress).toHaveAttribute('aria-valuemin', '0');
    expect(progress).toHaveAttribute('aria-valuemax', '100');
  });

  it('renders the track and indicator slots', () => {
    render(<Progress value={25} aria-label="Track" />);
    const progress = screen.getByRole('progressbar', { name: 'Track' });
    const track = progress.querySelector('[data-slot="progress-track"]');
    expect(track).toBeInTheDocument();
    expect(track?.querySelector('[data-slot="progress-indicator"]')).toBeInTheDocument();
  });

  it('is labelled by ProgressLabel and shows ProgressValue', () => {
    render(
      <Progress value={60}>
        <ProgressLabel>Downloading</ProgressLabel>
        <ProgressValue />
      </Progress>,
    );
    expect(screen.getByRole('progressbar', { name: 'Downloading' })).toBeInTheDocument();
    expect(screen.getByText('60%')).toHaveAttribute('data-slot', 'progress-value');
  });

  it('exposes completion state', () => {
    render(<Progress value={100} aria-label="Done" />);
    expect(screen.getByRole('progressbar', { name: 'Done' })).toHaveAttribute('data-complete');
  });

  it('is indeterminate when value is null', () => {
    render(<Progress value={null} aria-label="Loading" />);
    const progress = screen.getByRole('progressbar', { name: 'Loading' });
    expect(progress).not.toHaveAttribute('aria-valuenow');
    expect(progress).toHaveAttribute('data-indeterminate');
  });
});
