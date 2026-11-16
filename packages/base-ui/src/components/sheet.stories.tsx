import type { Story, StoryDefault } from '@ladle/react';
import type { ReactNode } from 'react';

import { Button } from './button.tsx';
import { Input } from './input.tsx';
import { Label } from './label.tsx';
import {
  Sheet as SheetComponent,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './sheet.tsx';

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

const SIDES = ['top', 'right', 'bottom', 'left'] as const;

export const Sheet: Story = () => (
  <div className="space-y-8">
    <Section title="Default (right)">
      <SheetComponent>
        <SheetTrigger render={<Button variant="outline" />}>Edit profile</SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>Make changes to your profile here.</SheetDescription>
          </SheetHeader>
          <div className="grid gap-2 px-4">
            <Label htmlFor="sheet-name">Name</Label>
            <Input id="sheet-name" defaultValue="Ada Lovelace" />
          </div>
          <SheetFooter>
            <SheetClose render={<Button />}>Save changes</SheetClose>
          </SheetFooter>
        </SheetContent>
      </SheetComponent>
    </Section>
    <Section title="Sides">
      <div className="flex flex-wrap gap-3">
        {SIDES.map((side) => (
          <SheetComponent key={side}>
            <SheetTrigger render={<Button variant="outline" />}>{side}</SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle>From the {side}</SheetTitle>
                <SheetDescription>Sheets slide in from any edge.</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </SheetComponent>
        ))}
      </div>
    </Section>
    <Section title="Without close button">
      <SheetComponent>
        <SheetTrigger render={<Button variant="outline" />}>Open</SheetTrigger>
        <SheetContent showCloseButton={false}>
          <SheetHeader>
            <SheetTitle>No close button</SheetTitle>
            <SheetDescription>Press Escape or use the footer action.</SheetDescription>
          </SheetHeader>
          <SheetFooter>
            <SheetClose render={<Button variant="outline" />}>Dismiss</SheetClose>
          </SheetFooter>
        </SheetContent>
      </SheetComponent>
    </Section>
  </div>
);
