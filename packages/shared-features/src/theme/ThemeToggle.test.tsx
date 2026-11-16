import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { mockMatchMedia } from '../test/match-media.ts';
import { createThemeStore } from './theme-store.ts';
import { ThemeToggle } from './ThemeToggle.tsx';

describe('ThemeToggle', () => {
  it('reflects and updates the store', async () => {
    mockMatchMedia(false);
    const store = createThemeStore({
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    });
    render(<ThemeToggle store={store} />);
    const group = screen.getByRole('group', { name: 'Theme' });
    expect(group).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'System' })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(screen.getByRole('button', { name: 'Dark' }));
    expect(store.getState().preference).toBe('dark');
    expect(screen.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true');
  });
});
