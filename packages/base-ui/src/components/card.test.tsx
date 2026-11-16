import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card.tsx';

describe('Card', () => {
  it('renders all sections with their data-slot attributes', () => {
    render(
      <Card data-testid="card">
        <CardHeader data-testid="header">
          <CardTitle>Title</CardTitle>
          <CardDescription>Description</CardDescription>
          <CardAction>Action</CardAction>
        </CardHeader>
        <CardContent>Content</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>,
    );
    expect(screen.getByTestId('card')).toHaveAttribute('data-slot', 'card');
    expect(screen.getByTestId('header')).toHaveAttribute('data-slot', 'card-header');
    expect(screen.getByText('Title')).toHaveAttribute('data-slot', 'card-title');
    expect(screen.getByText('Description')).toHaveAttribute('data-slot', 'card-description');
    expect(screen.getByText('Action')).toHaveAttribute('data-slot', 'card-action');
    expect(screen.getByText('Content')).toHaveAttribute('data-slot', 'card-content');
    expect(screen.getByText('Footer')).toHaveAttribute('data-slot', 'card-footer');
  });

  it('defaults to the default size', () => {
    render(<Card data-testid="card" />);
    expect(screen.getByTestId('card')).toHaveAttribute('data-size', 'default');
  });

  it('exposes the sm size via data-size', () => {
    render(<Card data-testid="card" size="sm" />);
    expect(screen.getByTestId('card')).toHaveAttribute('data-size', 'sm');
  });

  it('forwards native props and merges className', () => {
    render(<Card aria-label="Profile" className="max-w-sm" role="region" />);
    const card = screen.getByRole('region', { name: 'Profile' });
    expect(card).toHaveClass('max-w-sm', 'rounded-xl');
  });

  it('supports interactive content in the footer', async () => {
    const onClick = vi.fn<() => void>();
    render(
      <Card>
        <CardFooter>
          <button type="button" onClick={onClick}>
            Continue
          </button>
        </CardFooter>
      </Card>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
