import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Button } from './button.tsx';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './sheet.tsx';

function renderSheet(side?: 'top' | 'right' | 'bottom' | 'left') {
  return render(
    <Sheet>
      <SheetTrigger render={<Button />}>Open settings</SheetTrigger>
      <SheetContent {...(side ? { side } : {})}>
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>Adjust your preferences.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Done</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>,
  );
}

describe('Sheet', () => {
  it('opens from the trigger as a labelled dialog on the right by default', async () => {
    renderSheet();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Open settings' }));
    const sheet = await screen.findByRole('dialog', { name: 'Settings' });
    expect(sheet).toHaveAccessibleDescription('Adjust your preferences.');
    expect(sheet).toHaveAttribute('data-side', 'right');
  });

  it('supports other sides', async () => {
    renderSheet('left');
    await userEvent.click(screen.getByRole('button', { name: 'Open settings' }));
    expect(await screen.findByRole('dialog')).toHaveAttribute('data-side', 'left');
  });

  it('closes via SheetClose and the built-in close button', async () => {
    renderSheet();
    await userEvent.click(screen.getByRole('button', { name: 'Open settings' }));
    await screen.findByRole('dialog');
    await userEvent.click(screen.getByRole('button', { name: 'Done' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    await userEvent.click(screen.getByRole('button', { name: 'Open settings' }));
    await screen.findByRole('dialog');
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });
});
