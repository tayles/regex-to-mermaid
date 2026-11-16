import type { Story, StoryDefault } from '@ladle/react';
import { ArrowBigUpIcon, CommandIcon, CornerDownLeftIcon } from 'lucide-react';
import type * as React from 'react';

import { Kbd as BaseKbd, KbdGroup } from './kbd.tsx';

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

export const Kbd: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <BaseKbd>Esc</BaseKbd>
    </Section>
    <Section title="Group">
      <div className="flex flex-col items-start gap-4">
        <KbdGroup>
          <BaseKbd>Ctrl</BaseKbd>
          <span>+</span>
          <BaseKbd>B</BaseKbd>
        </KbdGroup>
        <KbdGroup>
          <BaseKbd>⌘</BaseKbd>
          <BaseKbd>⇧</BaseKbd>
          <BaseKbd>P</BaseKbd>
        </KbdGroup>
      </div>
    </Section>
    <Section title="With icon">
      <div className="flex flex-wrap items-center gap-3">
        <BaseKbd>
          <CommandIcon />K
        </BaseKbd>
        <BaseKbd>
          <ArrowBigUpIcon />
          Shift
        </BaseKbd>
        <BaseKbd>
          <CornerDownLeftIcon />
          Enter
        </BaseKbd>
      </div>
    </Section>
    <Section title="In text">
      <p className="text-sm text-muted-foreground">
        Press{' '}
        <KbdGroup>
          <BaseKbd>⌘</BaseKbd>
          <BaseKbd>K</BaseKbd>
        </KbdGroup>{' '}
        to open the command palette, or <BaseKbd>Esc</BaseKbd> to close it.
      </p>
    </Section>
  </div>
);
