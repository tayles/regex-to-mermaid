import type { Story, StoryDefault } from '@ladle/react';
import { MailIcon } from 'lucide-react';
import type * as React from 'react';

import { Checkbox } from './checkbox.tsx';
import { Input } from './input.tsx';
import { Label as BaseLabel } from './label.tsx';

export default {
  title: 'Base UI',
} satisfies StoryDefault;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-3 text-sm font-medium text-muted-foreground">{title}</h3>
      {children}
    </section>
  );
}

export const Label: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <BaseLabel>Label</BaseLabel>
    </Section>
    <Section title="With input">
      <div className="flex w-72 flex-col gap-2">
        <BaseLabel htmlFor="label-story-email">Email</BaseLabel>
        <Input id="label-story-email" type="email" placeholder="you@example.com" />
      </div>
    </Section>
    <Section title="With checkbox">
      <BaseLabel>
        <Checkbox />
        Accept terms and conditions
      </BaseLabel>
    </Section>
    <Section title="With icon">
      <BaseLabel>
        <MailIcon className="size-4" />
        Notifications
      </BaseLabel>
    </Section>
    <Section title="Disabled">
      <div className="group flex w-72 flex-col gap-2" data-disabled="true">
        <BaseLabel htmlFor="label-story-disabled">Disabled field</BaseLabel>
        <Input id="label-story-disabled" disabled placeholder="Unavailable" />
      </div>
    </Section>
  </div>
);
