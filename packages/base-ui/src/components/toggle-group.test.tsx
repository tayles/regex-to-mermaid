import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { ToggleGroup, ToggleGroupItem } from './toggle-group.tsx';

function renderGroup(props: Partial<React.ComponentProps<typeof ToggleGroup>> = {}) {
  return render(
    <ToggleGroup aria-label="Text alignment" {...props}>
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
      <ToggleGroupItem value="center">Center</ToggleGroupItem>
      <ToggleGroupItem value="right" disabled>
        Right
      </ToggleGroupItem>
    </ToggleGroup>,
  );
}

describe('ToggleGroup', () => {
  it('renders a group with data attributes', () => {
    renderGroup({ variant: 'outline', size: 'sm', spacing: 0 });
    const group = screen.getByRole('group', { name: 'Text alignment' });
    expect(group).toHaveAttribute('data-slot', 'toggle-group');
    expect(group).toHaveAttribute('data-variant', 'outline');
    expect(group).toHaveAttribute('data-size', 'sm');
    expect(group).toHaveAttribute('data-spacing', '0');
    expect(group).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('passes group variant and size to items via context', () => {
    renderGroup({ variant: 'outline', size: 'lg' });
    const item = screen.getByRole('button', { name: 'Left' });
    expect(item).toHaveAttribute('data-slot', 'toggle-group-item');
    expect(item).toHaveAttribute('data-variant', 'outline');
    expect(item).toHaveAttribute('data-size', 'lg');
  });

  it('allows a single pressed item by default', async () => {
    const onValueChange =
      vi.fn<NonNullable<React.ComponentProps<typeof ToggleGroup>['onValueChange']>>();
    renderGroup({ onValueChange });
    const left = screen.getByRole('button', { name: 'Left' });
    const center = screen.getByRole('button', { name: 'Center' });
    await userEvent.click(left);
    expect(left).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(center);
    expect(center).toHaveAttribute('aria-pressed', 'true');
    expect(left).toHaveAttribute('aria-pressed', 'false');
    expect(onValueChange.mock.calls.at(-1)?.[0]).toEqual(['center']);
  });

  it('allows multiple pressed items when multiple is set', async () => {
    renderGroup({ multiple: true });
    await userEvent.click(screen.getByRole('button', { name: 'Left' }));
    await userEvent.click(screen.getByRole('button', { name: 'Center' }));
    expect(screen.getByRole('button', { name: 'Left' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Center' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('supports arrow key navigation and skips disabled items on click', async () => {
    renderGroup();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Left' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    const center = screen.getByRole('button', { name: 'Center' });
    expect(center).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(center).toHaveAttribute('aria-pressed', 'true');
    const right = screen.getByRole('button', { name: 'Right' });
    await userEvent.click(right);
    expect(right).toHaveAttribute('aria-pressed', 'false');
  });
});
