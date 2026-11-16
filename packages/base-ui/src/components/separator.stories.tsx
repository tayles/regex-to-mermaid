import type { Story, StoryDefault } from '@ladle/react';
import type * as React from 'react';

import { Separator as BaseSeparator } from './separator.tsx';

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

export const Separator: Story = () => (
  <div className="space-y-8">
    <Section title="Horizontal">
      <div className="w-72">
        <div className="flex flex-col gap-1">
          <h4 className="text-sm font-medium">Base UI</h4>
          <p className="text-sm text-muted-foreground">Unstyled, accessible components.</p>
        </div>
        <BaseSeparator className="my-4" />
        <p className="text-sm">Composable building blocks for design systems.</p>
      </div>
    </Section>
    <Section title="Vertical">
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Blog</span>
        <BaseSeparator orientation="vertical" />
        <span>Docs</span>
        <BaseSeparator orientation="vertical" />
        <span>Source</span>
      </div>
    </Section>
    <Section title="In list">
      <div className="flex w-64 flex-col text-sm">
        {['Profile', 'Billing', 'Settings'].map((entry, index) => (
          <div key={entry}>
            {index > 0 && <BaseSeparator className="my-2" />}
            <span>{entry}</span>
          </div>
        ))}
      </div>
    </Section>
  </div>
);
