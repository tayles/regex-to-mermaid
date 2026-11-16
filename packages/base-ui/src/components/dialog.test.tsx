import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Button } from './button.tsx';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog.tsx';

function renderDialog(
  props: { onOpenChange?: (open: boolean) => void; showCloseButton?: boolean } = {},
) {
  const { onOpenChange, showCloseButton } = props;
  return render(
    <Dialog {...(onOpenChange ? { onOpenChange } : {})}>
      <DialogTrigger render={<Button />}>Edit profile</DialogTrigger>
      <DialogContent {...(showCloseButton === undefined ? {} : { showCloseButton })}>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here.</DialogDescription>
        </DialogHeader>
        <input aria-label="Name" />
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>,
  );
}

describe('Dialog', () => {
  it('is closed until the trigger is clicked', async () => {
    renderDialog();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
    expect(await screen.findByRole('dialog')).toBeInTheDocument();
  });

  it('labels the dialog with its title and description', async () => {
    renderDialog();
    await userEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
    const dialog = await screen.findByRole('dialog', { name: 'Edit profile' });
    expect(dialog).toHaveAccessibleDescription('Make changes to your profile here.');
    expect(dialog).toHaveAttribute('data-slot', 'dialog-content');
  });

  it('closes via the built-in close button and reports the change', async () => {
    const onOpenChange = vi.fn<(open: boolean) => void>();
    renderDialog({ onOpenChange });
    await userEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
    expect(onOpenChange).toHaveBeenLastCalledWith(true, expect.anything());
    await screen.findByRole('dialog');
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false, expect.anything());
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes via a DialogClose in the footer', async () => {
    renderDialog();
    await userEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
    await screen.findByRole('dialog');
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes when Escape is pressed', async () => {
    renderDialog();
    await userEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
    await screen.findByRole('dialog');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('omits the close button when showCloseButton is false and supports controlled open', async () => {
    render(
      <Dialog open>
        <DialogContent showCloseButton={false}>
          <DialogTitle>Controlled</DialogTitle>
          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>,
    );
    const dialog = await screen.findByRole('dialog', { name: 'Controlled' });
    expect(dialog).toBeInTheDocument();
    const closeButtons = screen.getAllByRole('button', { name: 'Close' });
    expect(closeButtons).toHaveLength(1);
    expect(closeButtons[0]).toHaveTextContent('Close');
  });
});
