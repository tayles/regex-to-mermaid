import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { Slider } from './slider.tsx';

class ResizeObserverStub {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

// With `thumbAlignment="edge"` Base UI keeps thumbs `visibility: hidden` until it
// has measured layout, which never happens in jsdom — so include hidden elements.
const getSliders = () => screen.getAllByRole('slider', { hidden: true });
const getSlider = () => screen.getByRole('slider', { hidden: true });

describe('Slider', () => {
  beforeEach(() => {
    vi.stubGlobal('ResizeObserver', ResizeObserverStub);
  });

  it('renders a slider with the default value and slots', () => {
    const { container } = render(<Slider aria-label="Volume" defaultValue={[40]} />);
    expect(getSlider()).toHaveAttribute('aria-valuenow', '40');
    expect(container.querySelector('[data-slot="slider"]')).toHaveAttribute(
      'data-orientation',
      'horizontal',
    );
    expect(container.querySelector('[data-slot="slider-track"]')).toBeInTheDocument();
    expect(container.querySelector('[data-slot="slider-range"]')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-slot="slider-thumb"]')).toHaveLength(1);
  });

  it('renders one thumb per value in range mode', () => {
    render(<Slider defaultValue={[20, 80]} />);
    expect(getSliders().map((s) => s.getAttribute('aria-valuenow'))).toEqual(['20', '80']);
  });

  it('renders two thumbs when no value is provided', () => {
    render(<Slider min={10} max={90} />);
    expect(getSliders()).toHaveLength(2);
  });

  it('changes value with the keyboard', async () => {
    const onValueChange =
      vi.fn<NonNullable<React.ComponentProps<typeof Slider>['onValueChange']>>();
    render(<Slider defaultValue={[50]} step={5} onValueChange={onValueChange} />);
    const slider = getSlider();
    act(() => {
      slider.focus();
    });
    await userEvent.keyboard('{ArrowRight}');
    expect(slider).toHaveAttribute('aria-valuenow', '55');
    expect(onValueChange.mock.calls[0]?.[0]).toEqual([55]);
  });

  it('respects min and max bounds', async () => {
    render(<Slider defaultValue={[10]} min={0} max={10} />);
    const slider = getSlider();
    act(() => {
      slider.focus();
    });
    await userEvent.keyboard('{ArrowRight}');
    expect(slider).toHaveAttribute('aria-valuenow', '10');
    await userEvent.keyboard('{Home}');
    expect(slider).toHaveAttribute('aria-valuenow', '0');
  });

  it('marks the slider as disabled', () => {
    const { container } = render(<Slider defaultValue={[30]} disabled />);
    expect(getSlider()).toBeDisabled();
    expect(container.querySelector('[data-slot="slider"]')).toHaveAttribute('data-disabled');
  });
});
