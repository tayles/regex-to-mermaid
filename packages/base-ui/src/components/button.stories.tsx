import type { Story, StoryDefault } from '@ladle/react';
import { PlusIcon } from 'lucide-react';
import { type ReactNode } from 'react';

import { Button as ButtonComponent } from './button.tsx';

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

export const Button: Story = () => (
  <div className="space-y-8">
    <Section title="Variants">
      <div className="flex flex-wrap gap-3">
        <ButtonComponent>Default</ButtonComponent>
        <ButtonComponent variant="secondary">Secondary</ButtonComponent>
        <ButtonComponent variant="outline">Outline</ButtonComponent>
        <ButtonComponent variant="ghost">Ghost</ButtonComponent>
        <ButtonComponent variant="link">Link</ButtonComponent>
        <ButtonComponent variant="destructive">Destructive</ButtonComponent>
      </div>
    </Section>
    <Section title="Sizes">
      <div className="flex flex-wrap items-center gap-3">
        <ButtonComponent size="xs">Extra small</ButtonComponent>
        <ButtonComponent size="sm">Small</ButtonComponent>
        <ButtonComponent>Default</ButtonComponent>
        <ButtonComponent size="lg">Large</ButtonComponent>
        <ButtonComponent size="icon" aria-label="Add">
          <PlusIcon />
        </ButtonComponent>
      </div>
    </Section>
    <Section title="Disabled">
      <ButtonComponent disabled>Disabled</ButtonComponent>
    </Section>
  </div>
);
