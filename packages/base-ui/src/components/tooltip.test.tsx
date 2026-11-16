import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip.tsx';

function renderTooltip(props: Partial<React.ComponentProps<typeof Tooltip>> = {}) {
  return render(
    <TooltipProvider>
      <Tooltip {...props}>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent>Add to library</TooltipContent>
      </Tooltip>
    </TooltipProvider>,
  );
}

describe('Tooltip', () => {
  it('is hidden until interacted with', () => {
    renderTooltip();
    expect(screen.getByRole('button', { name: 'Hover me' })).toHaveAttribute(
      'data-slot',
      'tooltip-trigger',
    );
    expect(screen.queryByText('Add to library')).not.toBeInTheDocument();
  });

  it('opens on hover and closes on unhover', async () => {
    renderTooltip();
    const trigger = screen.getByRole('button', { name: 'Hover me' });
    await userEvent.hover(trigger);
    const content = await screen.findByText('Add to library');
    expect(content.closest('[data-slot="tooltip-content"]')).toBeInTheDocument();
    await userEvent.unhover(trigger);
    await waitFor(() => {
      expect(screen.queryByText('Add to library')).not.toBeInTheDocument();
    });
  });

  it('opens on keyboard focus', async () => {
    renderTooltip();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Hover me' })).toHaveFocus();
    expect(await screen.findByText('Add to library')).toBeInTheDocument();
  });

  it('renders in a portal on the requested side when controlled open', async () => {
    const { container } = render(
      <TooltipProvider>
        <Tooltip open>
          <TooltipTrigger>Trigger</TooltipTrigger>
          <TooltipContent side="bottom">Portalled</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    const content = await screen.findByText('Portalled');
    const popup = content.closest('[data-slot="tooltip-content"]');
    expect(popup).toHaveAttribute('data-side', 'bottom');
    expect(container).not.toContainElement(content);
  });
});
