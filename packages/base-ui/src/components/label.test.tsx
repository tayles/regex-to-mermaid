import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Label } from './label.tsx';

describe('Label', () => {
  it('renders a label with data-slot', () => {
    render(<Label>Email</Label>);
    const label = screen.getByText('Email');
    expect(label.tagName).toBe('LABEL');
    expect(label).toHaveAttribute('data-slot', 'label');
  });

  it('provides an accessible name to the associated control via htmlFor', () => {
    render(
      <>
        <Label htmlFor="email">Email address</Label>
        <input id="email" type="email" />
      </>,
    );
    expect(screen.getByRole('textbox', { name: 'Email address' })).toBeInTheDocument();
  });

  it('focuses the associated input when clicked', async () => {
    render(
      <>
        <Label htmlFor="username">Username</Label>
        <input id="username" />
      </>,
    );
    await userEvent.click(screen.getByText('Username'));
    expect(screen.getByRole('textbox', { name: 'Username' })).toHaveFocus();
  });

  it('toggles a wrapped checkbox when clicked', async () => {
    render(
      <Label>
        <input type="checkbox" />
        Accept terms
      </Label>,
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
    expect(checkbox).not.toBeChecked();
    await userEvent.click(screen.getByText('Accept terms'));
    expect(checkbox).toBeChecked();
  });

  it('merges custom class names', () => {
    render(<Label className="text-lg">Name</Label>);
    expect(screen.getByText('Name')).toHaveClass('text-lg', 'font-medium');
  });
});
