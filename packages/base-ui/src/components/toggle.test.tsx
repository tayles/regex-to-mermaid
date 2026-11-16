import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BoldIcon } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';

import { Toggle } from './toggle.tsx';

describe('Toggle', () => {
  it('renders an unpressed toggle button', () => {
    render(
      <Toggle aria-label="Bold">
        <BoldIcon />
      </Toggle>,
    );
    const toggle = screen.getByRole('button', { name: 'Bold' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(toggle).toHaveAttribute('data-slot', 'toggle');
  });

  it('toggles pressed state on click', async () => {
    const onPressedChange =
      vi.fn<NonNullable<React.ComponentProps<typeof Toggle>['onPressedChange']>>();
    render(<Toggle onPressedChange={onPressedChange}>Italic</Toggle>);
    const toggle = screen.getByRole('button', { name: 'Italic' });
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(toggle).toHaveAttribute('data-pressed');
    expect(onPressedChange.mock.calls[0]?.[0]).toBe(true);
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });

  it('toggles with the keyboard', async () => {
    render(<Toggle>Underline</Toggle>);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Underline' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('does not toggle when disabled', async () => {
    const onPressedChange =
      vi.fn<NonNullable<React.ComponentProps<typeof Toggle>['onPressedChange']>>();
    render(
      <Toggle disabled onPressedChange={onPressedChange}>
        Strike
      </Toggle>,
    );
    const toggle = screen.getByRole('button', { name: 'Strike' });
    await userEvent.click(toggle);
    expect(toggle).toBeDisabled();
    expect(onPressedChange).not.toHaveBeenCalled();
  });

  it('applies variant and size classes', () => {
    render(
      <Toggle variant="outline" size="lg">
        Outline
      </Toggle>,
    );
    const toggle = screen.getByRole('button', { name: 'Outline' });
    expect(toggle).toHaveClass('border', 'h-9');
  });
});
