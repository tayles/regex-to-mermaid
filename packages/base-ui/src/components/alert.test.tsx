import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InfoIcon } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';

import { Alert, AlertAction, AlertDescription, AlertTitle } from './alert.tsx';

describe('Alert', () => {
  it('renders with the alert role and its title and description', () => {
    render(
      <Alert>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Something happened.</AlertDescription>
      </Alert>,
    );
    const alert = screen.getByRole('alert');
    expect(alert).toHaveAttribute('data-slot', 'alert');
    expect(alert).toHaveTextContent('Heads up');
    expect(alert).toHaveTextContent('Something happened.');
  });

  it('sets data-slot on each subcomponent', () => {
    render(
      <Alert>
        <AlertTitle>Title</AlertTitle>
        <AlertDescription>Description</AlertDescription>
        <AlertAction>Action</AlertAction>
      </Alert>,
    );
    expect(screen.getByText('Title')).toHaveAttribute('data-slot', 'alert-title');
    expect(screen.getByText('Description')).toHaveAttribute('data-slot', 'alert-description');
    expect(screen.getByText('Action')).toHaveAttribute('data-slot', 'alert-action');
  });

  it('applies the destructive variant classes', () => {
    render(<Alert variant="destructive">Failed</Alert>);
    expect(screen.getByRole('alert')).toHaveClass('text-destructive');
  });

  it('merges a custom className', () => {
    render(<Alert className="custom-class">Note</Alert>);
    expect(screen.getByRole('alert')).toHaveClass('custom-class', 'rounded-lg');
  });

  it('renders an icon and an interactive action', async () => {
    const onClick = vi.fn<() => void>();
    render(
      <Alert>
        <InfoIcon data-testid="icon" />
        <AlertTitle>Update available</AlertTitle>
        <AlertAction>
          <button type="button" onClick={onClick}>
            Dismiss
          </button>
        </AlertAction>
      </Alert>,
    );
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
