import type { Story, StoryDefault } from '@ladle/react';
import { type ReactNode, useState } from 'react';

import { Input as InputComponent } from './input.tsx';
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

function ControlledInput() {
  const [value, setValue] = useState('');
  return (
    <div className="flex max-w-sm flex-col gap-2">
      <InputComponent
        placeholder="Type something"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <p className="text-sm text-muted-foreground">Value: {value || '(empty)'}</p>
    </div>
  );
}

export const Input: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <InputComponent className="max-w-sm" placeholder="Email" type="email" />
    </Section>
    <Section title="With label">
      <div className="flex max-w-sm flex-col gap-2">
        <Label htmlFor="story-email">Email</Label>
        <InputComponent id="story-email" placeholder="you@example.com" type="email" />
      </div>
    </Section>
    <Section title="Types">
      <div className="flex max-w-sm flex-col gap-3">
        <InputComponent placeholder="Text" type="text" />
        <InputComponent placeholder="Password" type="password" />
        <InputComponent placeholder="Number" type="number" />
        <InputComponent type="date" />
        <InputComponent type="file" />
      </div>
    </Section>
    <Section title="Disabled">
      <InputComponent className="max-w-sm" disabled placeholder="Disabled" />
    </Section>
    <Section title="Invalid">
      <InputComponent aria-invalid className="max-w-sm" defaultValue="not-an-email" />
    </Section>
    <Section title="Controlled">
      <ControlledInput />
    </Section>
  </div>
);
