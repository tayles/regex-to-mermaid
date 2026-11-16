import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from './sidebar.tsx';

function State() {
  const { state } = useSidebar();
  return <output aria-label="Sidebar state">{state}</output>;
}

function renderSidebar(defaultOpen = true) {
  return render(
    <SidebarProvider defaultOpen={defaultOpen}>
      <Sidebar>
        <SidebarHeader>Header</SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Examples</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>Email</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
        <State />
      </SidebarInset>
    </SidebarProvider>,
  );
}

describe('Sidebar', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the desktop sidebar and toggles it from the trigger', async () => {
    renderSidebar();
    expect(screen.getByRole('button', { name: 'Email' })).toHaveAttribute('data-active');
    expect(screen.getByRole('status', { name: 'Sidebar state' })).toHaveTextContent('expanded');
    await userEvent.click(screen.getByRole('button', { name: 'Toggle Sidebar' }));
    expect(screen.getByRole('status', { name: 'Sidebar state' })).toHaveTextContent('collapsed');
  });

  it('starts collapsed when defaultOpen is false and toggles with the keyboard shortcut', async () => {
    renderSidebar(false);
    expect(screen.getByRole('status', { name: 'Sidebar state' })).toHaveTextContent('collapsed');
    await userEvent.keyboard('{Control>}b{/Control}');
    expect(screen.getByRole('status', { name: 'Sidebar state' })).toHaveTextContent('expanded');
  });

  it('throws when useSidebar is used outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<State />)).toThrow('useSidebar must be used within a SidebarProvider.');
  });
});
