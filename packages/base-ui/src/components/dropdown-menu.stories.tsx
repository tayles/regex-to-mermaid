import type { Story, StoryDefault } from '@ladle/react';
import { LogOutIcon, SettingsIcon, UserIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';

import { Button } from './button.tsx';
import {
  DropdownMenu as DropdownMenuComponent,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from './dropdown-menu.tsx';

export default {
  title: 'Base UI',
} satisfies StoryDefault;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="mb-3 text-sm font-medium text-muted-foreground">{title}</h3>
      {children}
    </section>
  );
}

function CheckboxMenu() {
  const [flags, setFlags] = useState({ g: true, i: false, m: false });
  return (
    <DropdownMenuComponent>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Flags</DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Regular expression flags</DropdownMenuLabel>
          {(Object.keys(flags) as (keyof typeof flags)[]).map((flag) => (
            <DropdownMenuCheckboxItem
              key={flag}
              checked={flags[flag]}
              closeOnClick={false}
              onCheckedChange={(checked) => setFlags((prev) => ({ ...prev, [flag]: checked }))}
            >
              {flag}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenuComponent>
  );
}

function RadioMenu() {
  const [direction, setDirection] = useState('LR');
  return (
    <DropdownMenuComponent>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Direction: {direction}
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={direction} onValueChange={setDirection}>
          <DropdownMenuRadioItem value="LR">Horizontal</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="TD">Vertical</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenuComponent>
  );
}

export const DropdownMenu: Story = () => (
  <div className="space-y-8">
    <Section title="Items, shortcuts and submenu">
      <DropdownMenuComponent>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Open menu</DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel>My account</DropdownMenuLabel>
            <DropdownMenuItem>
              <UserIcon />
              Profile
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <SettingsIcon />
              Settings
              <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Copy link</DropdownMenuItem>
                <DropdownMenuItem>Email</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <LogOutIcon />
            Log out
          </DropdownMenuItem>
          <DropdownMenuItem disabled>Disabled</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenuComponent>
    </Section>
    <Section title="Checkbox items">
      <CheckboxMenu />
    </Section>
    <Section title="Radio items">
      <RadioMenu />
    </Section>
  </div>
);
