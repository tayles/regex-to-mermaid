import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Textarea } from './textarea.tsx';

describe('Textarea', () => {
  it('renders a textbox with a data-slot', () => {
    render(<Textarea aria-label="Message" placeholder="Type your message" />);
    const textarea = screen.getByRole('textbox', { name: 'Message' });
    expect(textarea).toHaveAttribute('data-slot', 'textarea');
    expect(textarea).toHaveAttribute('placeholder', 'Type your message');
  });

  it('accepts typed input', async () => {
    const onChange = vi.fn<React.ChangeEventHandler<HTMLTextAreaElement>>();
    render(<Textarea aria-label="Message" onChange={onChange} />);
    const textarea = screen.getByRole('textbox', { name: 'Message' });
    await userEvent.type(textarea, 'Hello{Enter}world');
    expect(textarea).toHaveValue('Hello\nworld');
    expect(onChange).toHaveBeenCalled();
  });

  it('does not accept input when disabled', async () => {
    render(<Textarea aria-label="Message" disabled />);
    const textarea = screen.getByRole('textbox', { name: 'Message' });
    expect(textarea).toBeDisabled();
    await userEvent.type(textarea, 'nope');
    expect(textarea).toHaveValue('');
  });

  it('exposes the invalid state and merges classes', () => {
    render(<Textarea aria-label="Bio" aria-invalid className="min-h-32" />);
    const textarea = screen.getByRole('textbox', { name: 'Bio' });
    expect(textarea).toBeInvalid();
    expect(textarea).toHaveClass('min-h-32');
  });
});
