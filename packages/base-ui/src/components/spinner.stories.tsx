import type { Story, StoryDefault } from '@ladle/react';
import { type ReactNode } from 'react';

import { Button } from './button.tsx';
import { Spinner as SpinnerComponent } from './spinner.tsx';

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

export const Spinner: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <SpinnerComponent />
    </Section>
    <Section title="Sizes">
      <div className="flex items-center gap-4">
        <SpinnerComponent className="size-3" />
        <SpinnerComponent />
        <SpinnerComponent className="size-6" />
        <SpinnerComponent className="size-8" />
      </div>
    </Section>
    <Section title="In button">
      <div className="flex flex-wrap gap-3">
        <Button disabled>
          <SpinnerComponent aria-label="Saving" />
          Saving…
        </Button>
        <Button variant="outline" disabled>
          <SpinnerComponent aria-label="Loading" />
          Loading
        </Button>
      </div>
    </Section>
  </div>
);
