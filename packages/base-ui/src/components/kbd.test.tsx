import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Kbd, KbdGroup } from './kbd.tsx';

describe('Kbd', () => {
  it('renders a kbd element with its content', () => {
    render(<Kbd>Esc</Kbd>);
    const key = screen.getByText('Esc');
    expect(key.tagName).toBe('KBD');
    expect(key).toHaveAttribute('data-slot', 'kbd');
  });

  it('merges custom class names', () => {
    render(<Kbd className="custom-key">K</Kbd>);
    expect(screen.getByText('K')).toHaveClass('custom-key', 'inline-flex');
  });

  it('forwards arbitrary props such as aria-label', () => {
    render(<Kbd aria-label="Command">⌘</Kbd>);
    expect(screen.getByLabelText('Command')).toHaveTextContent('⌘');
  });

  it('groups multiple keys inside a KbdGroup', () => {
    render(
      <KbdGroup data-testid="group">
        <Kbd>Ctrl</Kbd>
        <span>+</span>
        <Kbd>B</Kbd>
      </KbdGroup>,
    );
    const group = screen.getByTestId('group');
    expect(group).toHaveAttribute('data-slot', 'kbd-group');
    expect(group.querySelectorAll('[data-slot="kbd"]')).toHaveLength(2);
    expect(group).toHaveTextContent('Ctrl+B');
  });
});
