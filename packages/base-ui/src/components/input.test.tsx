import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Input } from './input.tsx';

describe('Input', () => {
  it('renders a textbox with data-slot', () => {
    render(<Input aria-label="Email" placeholder="you@example.com" />);
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('data-slot', 'input');
    expect(input).toHaveAttribute('placeholder', 'you@example.com');
  });

  it('accepts typed text and calls onChange', async () => {
    const onChange = vi.fn<(event: React.ChangeEvent<HTMLInputElement>) => void>();
    render(<Input aria-label="Name" onChange={onChange} />);
    const input = screen.getByRole('textbox', { name: 'Name' });
    await userEvent.type(input, 'Ada');
    expect(input).toHaveValue('Ada');
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it('passes the type attribute through', () => {
    render(<Input aria-label="Age" type="number" />);
    expect(screen.getByRole('spinbutton', { name: 'Age' })).toHaveAttribute('type', 'number');
  });

  it('does not accept input when disabled', async () => {
    render(<Input aria-label="Locked" disabled />);
    const input = screen.getByRole('textbox', { name: 'Locked' });
    expect(input).toBeDisabled();
    await userEvent.type(input, 'abc');
    expect(input).toHaveValue('');
  });

  it('exposes the invalid state', () => {
    render(<Input aria-label="Email" aria-invalid />);
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInvalid();
  });

  it('is associated with a label via htmlFor', () => {
    render(
      <>
        <label htmlFor="username">Username</label>
        <Input id="username" />
      </>,
    );
    expect(screen.getByLabelText('Username')).toHaveAttribute('data-slot', 'input');
  });
});
