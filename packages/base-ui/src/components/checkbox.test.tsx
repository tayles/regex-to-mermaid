import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Checkbox } from './checkbox.tsx';

describe('Checkbox', () => {
  it('renders an unchecked checkbox by default', () => {
    render(<Checkbox aria-label="Accept terms" />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
    expect(checkbox).toHaveAttribute('data-slot', 'checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('toggles when clicked and reports the new state', async () => {
    const onCheckedChange = vi.fn<(checked: boolean) => void>();
    render(<Checkbox aria-label="Accept terms" onCheckedChange={onCheckedChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(checkbox).toHaveAttribute('data-checked');
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    await userEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it('toggles with the keyboard', async () => {
    render(<Checkbox aria-label="Subscribe" />);
    const checkbox = screen.getByRole('checkbox', { name: 'Subscribe' });
    checkbox.focus();
    await userEvent.keyboard(' ');
    expect(checkbox).toBeChecked();
  });

  it('renders the indicator only when checked', () => {
    const { container } = render(<Checkbox aria-label="Checked" defaultChecked />);
    expect(container.querySelector('[data-slot="checkbox-indicator"]')).toBeInTheDocument();
  });

  it('does not toggle when disabled', async () => {
    const onCheckedChange = vi.fn<(checked: boolean) => void>();
    render(<Checkbox aria-label="Disabled" disabled onCheckedChange={onCheckedChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'Disabled' });
    expect(checkbox).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(checkbox);
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(checkbox).not.toBeChecked();
  });

  it('can be labelled by a wrapping label and marked invalid', async () => {
    render(
      <label>
        <Checkbox aria-invalid />
        Remember me
      </label>,
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Remember me' });
    expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    await userEvent.click(screen.getByText('Remember me'));
    expect(checkbox).toBeChecked();
  });
});
