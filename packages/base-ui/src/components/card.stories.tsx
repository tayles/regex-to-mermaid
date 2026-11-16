import type { Story, StoryDefault } from '@ladle/react';
import { BellIcon, MoreHorizontalIcon } from 'lucide-react';
import { type ReactNode } from 'react';

import { Button } from './button.tsx';
import {
  Card as CardComponent,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card.tsx';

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

export const Card: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <CardComponent className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Create project</CardTitle>
          <CardDescription>Deploy your new project in one click.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Pick a framework, connect a repository and you are ready to go.</p>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button>Deploy</Button>
        </CardFooter>
      </CardComponent>
    </Section>
    <Section title="With action">
      <CardComponent className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>You have 3 unread messages.</CardDescription>
          <CardAction>
            <Button variant="ghost" size="icon-sm" aria-label="More options">
              <MoreHorizontalIcon />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="flex items-center gap-3">
          <BellIcon className="size-4 text-muted-foreground" />
          <span>Push notifications are enabled.</span>
        </CardContent>
      </CardComponent>
    </Section>
    <Section title="Sizes">
      <div className="flex flex-wrap items-start gap-4">
        <CardComponent className="w-72">
          <CardHeader>
            <CardTitle>Default size</CardTitle>
            <CardDescription>Standard spacing.</CardDescription>
          </CardHeader>
          <CardContent>Card content</CardContent>
        </CardComponent>
        <CardComponent className="w-72" size="sm">
          <CardHeader>
            <CardTitle>Small size</CardTitle>
            <CardDescription>Compact spacing.</CardDescription>
          </CardHeader>
          <CardContent>Card content</CardContent>
        </CardComponent>
      </div>
    </Section>
    <Section title="Content only">
      <CardComponent className="w-full max-w-sm">
        <CardContent>A minimal card with only content.</CardContent>
      </CardComponent>
    </Section>
  </div>
);
