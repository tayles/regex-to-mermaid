import type { Story, StoryDefault } from '@ladle/react';
import { BookOpenIcon, HomeIcon, SettingsIcon } from 'lucide-react';

import {
  Sidebar as SidebarComponent,
  SidebarContent,
  SidebarFooter,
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
} from './sidebar.tsx';

export default {
  title: 'Base UI',
} satisfies StoryDefault;

const ITEMS = [
  { label: 'Home', icon: HomeIcon, active: true },
  { label: 'Examples', icon: BookOpenIcon, active: false },
  { label: 'Settings', icon: SettingsIcon, active: false },
] as const;

/** Offcanvas sidebar (the visualizer's examples panel); press ⌘/Ctrl+B or use the trigger. */
export const Sidebar: Story = () => (
  <div className="h-[480px] overflow-hidden rounded-lg border">
    <SidebarProvider className="min-h-0">
      <SidebarComponent collapsible="offcanvas" className="absolute">
        <SidebarHeader className="px-4 py-3 font-semibold">Regex Examples</SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {ITEMS.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton isActive={item.active} tooltip={item.label}>
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="px-4 py-3 text-xs text-muted-foreground">v1.0</SidebarFooter>
      </SidebarComponent>
      <SidebarInset className="p-4">
        <SidebarTrigger />
        <p className="mt-4 text-sm text-muted-foreground">Main content sits beside the sidebar.</p>
      </SidebarInset>
    </SidebarProvider>
  </div>
);
