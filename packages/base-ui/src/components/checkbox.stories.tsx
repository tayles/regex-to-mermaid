import type { Story, StoryDefault } from '@ladle/react';
import { type ReactNode, useState } from 'react';

import { Checkbox as CheckboxComponent } from './checkbox.tsx';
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

function ControlledCheckbox() {
  const [checked, setChecked] = useState(false);
  return (
    <div className="flex flex-col gap-3">
      <Label>
        <CheckboxComponent checked={checked} onCheckedChange={setChecked} />
        Enable notifications
      </Label>
      <p className="text-sm text-muted-foreground">Notifications are {checked ? 'on' : 'off'}.</p>
    </div>
  );
}

export const Checkbox: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <Label>
        <CheckboxComponent />
        Accept terms and conditions
      </Label>
    </Section>
    <Section title="States">
      <div className="flex flex-col gap-4">
        <Label>
          <CheckboxComponent />
          Unchecked
        </Label>
        <Label>
          <CheckboxComponent defaultChecked />
          Checked
        </Label>
        <Label>
          <CheckboxComponent disabled />
          Disabled
        </Label>
        <Label>
          <CheckboxComponent disabled defaultChecked />
          Disabled checked
        </Label>
      </div>
    </Section>
    <Section title="Invalid">
      <Label>
        <CheckboxComponent aria-invalid />
        You must accept the terms
      </Label>
    </Section>
    <Section title="Controlled">
      <ControlledCheckbox />
    </Section>
  </div>
);
