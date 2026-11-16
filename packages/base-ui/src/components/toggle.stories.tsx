import type { Story, StoryDefault } from '@ladle/react';
import { BoldIcon, BookmarkIcon, ItalicIcon, UnderlineIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';

import { Toggle as ToggleComponent } from './toggle.tsx';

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

function ControlledToggle() {
  const [pressed, setPressed] = useState(false);
  return (
    <ToggleComponent variant="outline" pressed={pressed} onPressedChange={setPressed}>
      <BookmarkIcon />
      {pressed ? 'Saved' : 'Save'}
    </ToggleComponent>
  );
}

export const Toggle: Story = () => (
  <div className="space-y-8">
    <Section title="Variants">
      <div className="flex flex-wrap gap-3">
        <ToggleComponent aria-label="Toggle bold">
          <BoldIcon />
        </ToggleComponent>
        <ToggleComponent aria-label="Toggle italic">
          <ItalicIcon />
        </ToggleComponent>
        <ToggleComponent variant="outline" aria-label="Toggle underline">
          <UnderlineIcon />
        </ToggleComponent>
      </div>
    </Section>
    <Section title="Sizes">
      <div className="flex flex-wrap items-center gap-3">
        <ToggleComponent size="sm" variant="outline" aria-label="Small">
          <BoldIcon />
        </ToggleComponent>
        <ToggleComponent variant="outline" aria-label="Default">
          <BoldIcon />
        </ToggleComponent>
        <ToggleComponent size="lg" variant="outline" aria-label="Large">
          <BoldIcon />
        </ToggleComponent>
      </div>
    </Section>
    <Section title="With text">
      <ToggleComponent variant="outline">
        <BookmarkIcon />
        Bookmark
      </ToggleComponent>
    </Section>
    <Section title="Controlled">
      <ControlledToggle />
    </Section>
    <Section title="Disabled">
      <ToggleComponent disabled aria-label="Toggle bold">
        <BoldIcon />
      </ToggleComponent>
    </Section>
  </div>
);
