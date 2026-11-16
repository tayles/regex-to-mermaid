import type { Story, StoryDefault } from '@ladle/react';
import { type ReactNode, useState } from 'react';

import { Button } from './button.tsx';
import {
  Dialog as DialogComponent,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog.tsx';
import { Input } from './input.tsx';
import { Label } from './label.tsx';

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

function ControlledDialog() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center gap-3">
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <span className="text-sm text-muted-foreground">Open: {String(open)}</span>
      <DialogComponent open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Controlled dialog</DialogTitle>
            <DialogDescription>Open state is managed by the parent component.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => setOpen(false)}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </DialogComponent>
    </div>
  );
}

export const Dialog: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <DialogComponent>
        <DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="dialog-name">Name</Label>
              <Input id="dialog-name" defaultValue="Ada Lovelace" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="dialog-username">Username</Label>
              <Input id="dialog-username" defaultValue="@ada" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </DialogComponent>
    </Section>
    <Section title="With footer close">
      <DialogComponent>
        <DialogTrigger render={<Button variant="outline" />}>Show terms</DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Terms of service</DialogTitle>
            <DialogDescription>Please read the following terms carefully.</DialogDescription>
          </DialogHeader>
          <p>
            By using this service you agree to be bound by these terms. If you do not agree, do not
            use the service.
          </p>
          <DialogFooter showCloseButton />
        </DialogContent>
      </DialogComponent>
    </Section>
    <Section title="Destructive">
      <DialogComponent>
        <DialogTrigger render={<Button variant="destructive" />}>Delete project</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete project?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. All data for this project will be removed.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <DialogClose render={<Button variant="destructive" />}>Delete</DialogClose>
          </DialogFooter>
        </DialogContent>
      </DialogComponent>
    </Section>
    <Section title="Controlled">
      <ControlledDialog />
    </Section>
  </div>
);
