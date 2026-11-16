import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs.tsx';

function renderTabs(props: Partial<React.ComponentProps<typeof Tabs>> = {}) {
  return render(
    <Tabs defaultValue="account" {...props}>
      <TabsList aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account settings</TabsContent>
      <TabsContent value="password">Password settings</TabsContent>
      <TabsContent value="billing">Billing settings</TabsContent>
    </Tabs>,
  );
}

describe('Tabs', () => {
  it('renders a tablist with the default tab selected', () => {
    renderTabs();
    expect(screen.getByRole('tablist', { name: 'Settings' })).toHaveAttribute(
      'data-variant',
      'default',
    );
    expect(screen.getByRole('tab', { name: 'Account' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Account settings');
  });

  it('switches panels on click', async () => {
    const onValueChange = vi.fn<NonNullable<React.ComponentProps<typeof Tabs>['onValueChange']>>();
    renderTabs({ onValueChange });
    await userEvent.click(screen.getByRole('tab', { name: 'Password' }));
    expect(screen.getByRole('tab', { name: 'Password' })).toHaveAttribute('aria-selected', 'true');
    expect(await screen.findByRole('tabpanel', { name: 'Password' })).toHaveTextContent(
      'Password settings',
    );
    expect(onValueChange.mock.calls[0]?.[0]).toBe('password');
  });

  it('moves focus between tabs with arrow keys', async () => {
    renderTabs();
    await userEvent.tab();
    expect(screen.getByRole('tab', { name: 'Account' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Password' })).toHaveFocus();
  });

  it('does not activate a disabled tab', async () => {
    renderTabs();
    const billing = screen.getByRole('tab', { name: 'Billing' });
    await userEvent.click(billing);
    expect(billing).not.toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Account settings');
  });

  it('sets orientation and variant data attributes', () => {
    const { container } = render(
      <Tabs defaultValue="a" orientation="vertical">
        <TabsList variant="line">
          <TabsTrigger value="a">A</TabsTrigger>
        </TabsList>
        <TabsContent value="a">Panel A</TabsContent>
      </Tabs>,
    );
    expect(container.querySelector('[data-slot="tabs"]')).toHaveAttribute(
      'data-orientation',
      'vertical',
    );
    expect(screen.getByRole('tablist')).toHaveAttribute('data-variant', 'line');
    expect(screen.getByRole('tab', { name: 'A' })).toHaveAttribute('data-slot', 'tabs-trigger');
  });
});
