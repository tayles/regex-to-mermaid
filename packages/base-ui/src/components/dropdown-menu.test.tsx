import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Button } from './button.tsx';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from './dropdown-menu.tsx';

function Menu({ onSelect }: { onSelect: () => void }) {
  const [checked, setChecked] = useState(false);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button />}>Options</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Account</DropdownMenuLabel>
          <DropdownMenuItem onClick={onSelect}>
            Profile
            <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={checked}
          closeOnClick={false}
          onCheckedChange={setChecked}
        >
          Show status bar
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

describe('DropdownMenu', () => {
  it('opens a menu from the trigger and runs item actions', async () => {
    const onSelect = vi.fn<() => void>();
    render(<Menu onSelect={onSelect} />);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Options' }));
    expect(await screen.findByRole('menu')).toBeInTheDocument();
    expect(screen.getByText('⌘P')).toHaveAttribute('data-slot', 'dropdown-menu-shortcut');
    await userEvent.click(screen.getByRole('menuitem', { name: /Profile/u }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('toggles checkbox items without closing', async () => {
    render(<Menu onSelect={() => {}} />);
    await userEvent.click(screen.getByRole('button', { name: 'Options' }));
    const item = await screen.findByRole('menuitemcheckbox', { name: 'Show status bar' });
    expect(item).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(item);
    expect(item).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });
});
