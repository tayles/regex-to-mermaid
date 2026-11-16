import type { Story, StoryDefault } from '@ladle/react';
import { type ReactNode, useState } from 'react';

import { Label } from './label.tsx';
import { Switch as SwitchComponent } from './switch.tsx';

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

function ControlledSwitch() {
  const [checked, setChecked] = useState(true);
  return (
    <div className="flex items-center gap-3">
      <SwitchComponent aria-label="Notifications" checked={checked} onCheckedChange={setChecked} />
      <span className="text-sm">Notifications {checked ? 'on' : 'off'}</span>
    </div>
  );
}

export const Switch: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <SwitchComponent aria-label="Airplane mode" />
    </Section>
    <Section title="With label">
      <div className="flex items-center gap-2">
        <SwitchComponent id="airplane-mode" />
        <Label htmlFor="airplane-mode">Airplane mode</Label>
      </div>
    </Section>
    <Section title="Sizes">
      <div className="flex items-center gap-4">
        <SwitchComponent aria-label="Small" size="sm" defaultChecked />
        <SwitchComponent aria-label="Default" defaultChecked />
      </div>
    </Section>
    <Section title="Controlled">
      <ControlledSwitch />
    </Section>
    <Section title="Disabled">
      <div className="flex items-center gap-4">
        <SwitchComponent aria-label="Disabled off" disabled />
        <SwitchComponent aria-label="Disabled on" disabled defaultChecked />
      </div>
    </Section>
    <Section title="Invalid">
      <SwitchComponent aria-label="Accept terms" aria-invalid />
    </Section>
  </div>
);
