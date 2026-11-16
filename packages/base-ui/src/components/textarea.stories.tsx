import type { Story, StoryDefault } from '@ladle/react';
import { type ReactNode, useState } from 'react';

import { Label } from './label.tsx';
import { Textarea as TextareaComponent } from './textarea.tsx';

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

function ControlledTextarea() {
  const [value, setValue] = useState('');
  return (
    <div className="flex max-w-md flex-col gap-2">
      <TextareaComponent
        aria-label="Feedback"
        placeholder="Leave feedback"
        maxLength={200}
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
        }}
      />
      <p className="text-right text-sm text-muted-foreground">{value.length}/200</p>
    </div>
  );
}

export const Textarea: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <div className="max-w-md">
        <TextareaComponent aria-label="Message" placeholder="Type your message here." />
      </div>
    </Section>
    <Section title="With label">
      <div className="flex max-w-md flex-col gap-2">
        <Label htmlFor="bio">Bio</Label>
        <TextareaComponent id="bio" placeholder="Tell us a little bit about yourself" />
        <p className="text-sm text-muted-foreground">You can @mention other users.</p>
      </div>
    </Section>
    <Section title="Controlled">
      <ControlledTextarea />
    </Section>
    <Section title="Disabled">
      <div className="max-w-md">
        <TextareaComponent aria-label="Disabled" placeholder="Disabled" disabled />
      </div>
    </Section>
    <Section title="Invalid">
      <div className="max-w-md">
        <TextareaComponent aria-label="Invalid" aria-invalid defaultValue="This value is invalid" />
      </div>
    </Section>
  </div>
);
