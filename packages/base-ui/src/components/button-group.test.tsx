import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from './button-group.tsx';
import { Button } from './button.tsx';

describe('ButtonGroup', () => {
  it('renders a labelled group containing its buttons', () => {
    render(
      <ButtonGroup aria-label="Text alignment">
        <Button>Left</Button>
        <Button>Right</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole('group', { name: 'Text alignment' });
    expect(group).toHaveAttribute('data-slot', 'button-group');
    expect(screen.getAllByRole('button')).toHaveLength(2);
  });

  it('sets data-orientation when an orientation is given', () => {
    render(
      <ButtonGroup aria-label="Vertical" orientation="vertical">
        <Button>One</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole('group', { name: 'Vertical' });
    expect(group).toHaveAttribute('data-orientation', 'vertical');
    expect(group).toHaveClass('flex-col');
  });

  it('lets each child button handle clicks independently', async () => {
    const onPrev = vi.fn<() => void>();
    const onNext = vi.fn<() => void>();
    render(
      <ButtonGroup aria-label="Pagination">
        <Button onClick={onPrev}>Previous</Button>
        <Button onClick={onNext}>Next</Button>
      </ButtonGroup>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onPrev).not.toHaveBeenCalled();
  });

  it('renders text and a separator', () => {
    render(
      <ButtonGroup aria-label="Url">
        <ButtonGroupText>https://</ButtonGroupText>
        <ButtonGroupSeparator data-testid="separator" />
        <Button>Go</Button>
      </ButtonGroup>,
    );
    expect(screen.getByText('https://')).toHaveAttribute('data-slot', 'button-group-text');
    const separator = screen.getByTestId('separator');
    expect(separator).toHaveAttribute('data-slot', 'button-group-separator');
    expect(separator).toHaveAttribute('aria-orientation', 'vertical');
  });

  it('renders ButtonGroupText as a custom element via the render prop', () => {
    render(
      <ButtonGroup aria-label="Labelled">
        <ButtonGroupText render={<label htmlFor="bg-input" />}>Search</ButtonGroupText>
        <input id="bg-input" />
      </ButtonGroup>,
    );
    expect(screen.getByLabelText('Search')).toBeInTheDocument();
    expect(screen.getByText('Search').tagName).toBe('LABEL');
  });
});
