import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchIcon } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from './input-group.tsx';

describe('InputGroup', () => {
  it('renders a group containing an input control and addon', () => {
    render(
      <InputGroup aria-label="Search">
        <InputGroupInput aria-label="Query" placeholder="Search..." />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>,
    );
    const group = screen.getByRole('group', { name: 'Search' });
    expect(group).toHaveAttribute('data-slot', 'input-group');
    const input = screen.getByRole('textbox', { name: 'Query' });
    expect(input).toHaveAttribute('data-slot', 'input-group-control');
  });

  it('sets data-align on addons (inline-start by default)', () => {
    render(
      <InputGroup>
        <InputGroupInput aria-label="Amount" />
        <InputGroupAddon data-testid="start">$</InputGroupAddon>
        <InputGroupAddon align="inline-end" data-testid="end">
          USD
        </InputGroupAddon>
      </InputGroup>,
    );
    expect(screen.getByTestId('start')).toHaveAttribute('data-align', 'inline-start');
    expect(screen.getByTestId('end')).toHaveAttribute('data-align', 'inline-end');
    expect(screen.getByTestId('start')).toHaveAttribute('data-slot', 'input-group-addon');
  });

  it('focuses the input when a non-button part of the addon is clicked', async () => {
    render(
      <InputGroup>
        <InputGroupInput aria-label="Website" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
      </InputGroup>,
    );
    await userEvent.click(screen.getByText('https://'));
    expect(screen.getByRole('textbox', { name: 'Website' })).toHaveFocus();
  });

  it('handles button clicks without stealing focus to the input', async () => {
    const onClick = vi.fn<() => void>();
    render(
      <InputGroup>
        <InputGroupInput aria-label="Message" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton onClick={onClick}>Send</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>,
    );
    const button = screen.getByRole('button', { name: 'Send' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('data-size', 'xs');
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('textbox', { name: 'Message' })).not.toHaveFocus();
  });

  it('accepts typing and supports disabled and invalid controls', async () => {
    render(
      <>
        <InputGroup>
          <InputGroupInput aria-label="Enabled" aria-invalid />
        </InputGroup>
        <InputGroup>
          <InputGroupInput aria-label="Disabled" disabled />
        </InputGroup>
      </>,
    );
    const enabled = screen.getByRole('textbox', { name: 'Enabled' });
    await userEvent.type(enabled, 'hello');
    expect(enabled).toHaveValue('hello');
    expect(enabled).toBeInvalid();
    expect(screen.getByRole('textbox', { name: 'Disabled' })).toBeDisabled();
  });

  it('renders a textarea control with a block-end addon', async () => {
    render(
      <InputGroup>
        <InputGroupTextarea aria-label="Comment" />
        <InputGroupAddon align="block-end" data-testid="footer">
          <InputGroupText>0/280</InputGroupText>
        </InputGroupAddon>
      </InputGroup>,
    );
    const textarea = screen.getByRole('textbox', { name: 'Comment' });
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(textarea).toHaveAttribute('data-slot', 'input-group-control');
    expect(screen.getByTestId('footer')).toHaveAttribute('data-align', 'block-end');
    await userEvent.type(textarea, 'Nice');
    expect(textarea).toHaveValue('Nice');
  });
});
