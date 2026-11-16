import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Toaster, createToastManager, useToastManager } from './toast.tsx';

function AddToastButton() {
  const manager = useToastManager();
  return (
    <button
      type="button"
      onClick={() => {
        manager.add({ title: 'Saved', description: 'Your changes were saved.' });
      }}
    >
      Save
    </button>
  );
}

describe('Toast', () => {
  it('shows a toast added through the hook', async () => {
    render(
      <Toaster toastManager={createToastManager()}>
        <AddToastButton />
      </Toaster>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText('Saved')).toBeInTheDocument();
    expect(screen.getByText('Your changes were saved.')).toBeInTheDocument();
    expect(document.body.querySelector('[data-slot="toast"]')).toBeInTheDocument();
  });

  it('shows a toast added through an external manager with a type icon', async () => {
    const manager = createToastManager();
    render(<Toaster toastManager={manager} />);
    act(() => {
      manager.add({ title: 'Upload failed', type: 'error' });
    });
    expect(await screen.findByText('Upload failed')).toBeInTheDocument();
    expect(document.body.querySelector('[data-slot="toast-icon"]')).toBeInTheDocument();
  });

  it('dismisses a toast with the close button', async () => {
    const manager = createToastManager();
    render(<Toaster toastManager={manager} />);
    act(() => {
      manager.add({ title: 'Dismiss me', timeout: 0 });
    });
    await screen.findByText('Dismiss me');
    // Base UI marks Close `aria-hidden` until the viewport is hovered/focused,
    // which also blanks its accessible name, so query it by slot.
    const close = document.body.querySelector('[data-slot="toast-close"]');
    expect(close).toHaveAttribute('aria-label', 'Close toast');
    await userEvent.click(close as HTMLElement);
    await waitFor(() => {
      expect(screen.queryByText('Dismiss me')).not.toBeInTheDocument();
    });
  });

  it('renders an action button that triggers its handler', async () => {
    const onClick = vi.fn<() => void>();
    const manager = createToastManager();
    render(<Toaster toastManager={manager} />);
    act(() => {
      manager.add({
        title: 'Message archived',
        timeout: 0,
        actionProps: { children: 'Undo', onClick },
      });
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Undo' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
