import type { Story, StoryDefault } from '@ladle/react';
import * as React from 'react';

import { Button } from './button.tsx';
import { Progress as BaseProgress, ProgressLabel, ProgressValue } from './progress.tsx';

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

function ControlledProgress() {
  const [value, setValue] = React.useState(20);
  return (
    <div className="flex w-80 flex-col gap-4">
      <BaseProgress value={value}>
        <ProgressLabel>Install</ProgressLabel>
        <ProgressValue />
      </BaseProgress>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setValue((v) => Math.max(0, v - 10))}>
          -10
        </Button>
        <Button size="sm" onClick={() => setValue((v) => Math.min(100, v + 10))}>
          +10
        </Button>
      </div>
    </div>
  );
}

export const Progress: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <div className="w-80">
        <BaseProgress value={60} aria-label="Progress" />
      </div>
    </Section>
    <Section title="With label">
      <div className="w-80">
        <BaseProgress value={42}>
          <ProgressLabel>Uploading files</ProgressLabel>
          <ProgressValue />
        </BaseProgress>
      </div>
    </Section>
    <Section title="Values">
      <div className="flex w-80 flex-col gap-6">
        {[0, 25, 50, 75, 100].map((value) => (
          <BaseProgress key={value} value={value}>
            <ProgressLabel>Step</ProgressLabel>
            <ProgressValue />
          </BaseProgress>
        ))}
      </div>
    </Section>
    <Section title="Indeterminate">
      <div className="w-80">
        <BaseProgress value={null}>
          <ProgressLabel>Preparing…</ProgressLabel>
        </BaseProgress>
      </div>
    </Section>
    <Section title="Controlled">
      <ControlledProgress />
    </Section>
  </div>
);
