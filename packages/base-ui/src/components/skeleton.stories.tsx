import type { Story, StoryDefault } from '@ladle/react';
import type * as React from 'react';

import { Skeleton as BaseSkeleton } from './skeleton.tsx';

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

export const Skeleton: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <BaseSkeleton className="h-4 w-48" />
    </Section>
    <Section title="Profile">
      <div className="flex items-center gap-4">
        <BaseSkeleton className="size-12 rounded-full" />
        <div className="flex flex-col gap-2">
          <BaseSkeleton className="h-4 w-48" />
          <BaseSkeleton className="h-4 w-32" />
        </div>
      </div>
    </Section>
    <Section title="Card">
      <div className="flex w-72 flex-col gap-3">
        <BaseSkeleton className="h-36 w-full rounded-xl" />
        <BaseSkeleton className="h-4 w-3/4" />
        <BaseSkeleton className="h-4 w-1/2" />
      </div>
    </Section>
    <Section title="List">
      <div className="flex w-80 flex-col gap-4">
        {['one', 'two', 'three'].map((key) => (
          <div key={key} className="flex items-center gap-3">
            <BaseSkeleton className="size-8 rounded-md" />
            <BaseSkeleton className="h-4 flex-1" />
          </div>
        ))}
      </div>
    </Section>
  </div>
);
