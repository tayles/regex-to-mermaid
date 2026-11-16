import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { RadioGroup, RadioGroupItem } from './radio-group.tsx';

function Plans(props: React.ComponentProps<typeof RadioGroup>) {
  return (
    <RadioGroup aria-label="Plan" {...props}>
      <label>
        <RadioGroupItem value="free" />
        Free
      </label>
      <label>
        <RadioGroupItem value="pro" />
        Pro
      </label>
      <label>
        <RadioGroupItem value="team" disabled />
        Team
      </label>
    </RadioGroup>
  );
}

describe('RadioGroup', () => {
  it('renders a radiogroup with radio items and data-slots', () => {
    render(<Plans />);
    const group = screen.getByRole('radiogroup', { name: 'Plan' });
    expect(group).toHaveAttribute('data-slot', 'radio-group');
    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(3);
    expect(screen.getByRole('radio', { name: 'Free' })).toHaveAttribute(
      'data-slot',
      'radio-group-item',
    );
  });

  it('respects the default value and shows the indicator', () => {
    render(<Plans defaultValue="pro" />);
    const pro = screen.getByRole('radio', { name: 'Pro' });
    expect(pro).toBeChecked();
    expect(pro).toHaveAttribute('data-checked');
    expect(pro.querySelector('[data-slot="radio-group-indicator"]')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Free' })).not.toBeChecked();
  });

  it('selects an item on click and calls onValueChange', async () => {
    const onValueChange = vi.fn<(value: unknown) => void>();
    render(<Plans defaultValue="free" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole('radio', { name: 'Pro' }));
    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Free' })).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith('pro', expect.anything());
  });

  it('moves selection with arrow keys', async () => {
    render(<Plans defaultValue="free" />);
    await userEvent.click(screen.getByRole('radio', { name: 'Free' }));
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Pro' })).toHaveFocus();
  });

  it('does not select a disabled item', async () => {
    const onValueChange = vi.fn<(value: unknown) => void>();
    render(<Plans onValueChange={onValueChange} />);
    const team = screen.getByRole('radio', { name: 'Team' });
    expect(team).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(team);
    expect(team).not.toBeChecked();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('disables every item when the group is disabled', () => {
    render(<Plans disabled />);
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio).toHaveAttribute('data-disabled');
    }
  });
});
