import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { UpdatePrompt } from './UpdatePrompt.tsx';

describe('UpdatePrompt', () => {
  it('renders nothing when idle', () => {
    const { container } = render(
      <UpdatePrompt
        needRefresh={false}
        offlineReady={false}
        onReload={() => {}}
        onDismiss={() => {}}
      />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('offers reload when an update is waiting', async () => {
    const onReload = vi.fn<() => void>();
    render(
      <UpdatePrompt needRefresh offlineReady={false} onReload={onReload} onDismiss={() => {}} />,
    );
    expect(screen.getByRole('status')).toHaveTextContent('A new version is available.');
    await userEvent.click(screen.getByRole('button', { name: 'Reload' }));
    expect(onReload).toHaveBeenCalled();
  });

  it('announces offline readiness and can be dismissed', async () => {
    const onDismiss = vi.fn<() => void>();
    render(
      <UpdatePrompt needRefresh={false} offlineReady onReload={() => {}} onDismiss={onDismiss} />,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Ready to work offline.');
    expect(screen.queryByRole('button', { name: 'Reload' })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(onDismiss).toHaveBeenCalled();
  });
});
