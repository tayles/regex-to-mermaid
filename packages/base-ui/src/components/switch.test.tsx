import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Switch } from './switch.tsx';

describe('Switch', () => {
  it('renders an unchecked switch with slot and size attributes', () => {
    render(<Switch aria-label="Airplane mode" />);
    const toggle = screen.getByRole('switch', { name: 'Airplane mode' });
    expect(toggle).not.toBeChecked();
    expect(toggle).toHaveAttribute('data-slot', 'switch');
    expect(toggle).toHaveAttribute('data-size', 'default');
    expect(toggle).toHaveAttribute('data-unchecked');
  });

  it('toggles when clicked', async () => {
    const onCheckedChange =
      vi.fn<NonNullable<React.ComponentProps<typeof Switch>['onCheckedChange']>>();
    render(<Switch aria-label="Wi-Fi" onCheckedChange={onCheckedChange} />);
    const toggle = screen.getByRole('switch', { name: 'Wi-Fi' });
    await userEvent.click(toggle);
    expect(toggle).toBeChecked();
    expect(toggle).toHaveAttribute('data-checked');
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange.mock.calls[0]?.[0]).toBe(true);
  });

  it('toggles with the keyboard', async () => {
    render(<Switch aria-label="Bluetooth" />);
    await userEvent.tab();
    const toggle = screen.getByRole('switch', { name: 'Bluetooth' });
    expect(toggle).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(toggle).toBeChecked();
  });

  it('does not toggle when disabled', async () => {
    const onCheckedChange =
      vi.fn<NonNullable<React.ComponentProps<typeof Switch>['onCheckedChange']>>();
    render(<Switch aria-label="Locked" disabled onCheckedChange={onCheckedChange} />);
    const toggle = screen.getByRole('switch', { name: 'Locked' });
    await userEvent.click(toggle);
    expect(toggle).not.toBeChecked();
    expect(toggle).toHaveAttribute('data-disabled');
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it('supports the small size and a controlled checked state', () => {
    render(<Switch aria-label="Small" size="sm" checked />);
    const toggle = screen.getByRole('switch', { name: 'Small' });
    expect(toggle).toHaveAttribute('data-size', 'sm');
    expect(toggle).toBeChecked();
  });
});
