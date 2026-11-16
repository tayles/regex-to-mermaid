import type { Story, StoryDefault } from '@ladle/react';
import type { ReactNode } from 'react';

import { ThemeToggle as ThemeToggleControl } from './ThemeToggle.tsx';
import { useTheme } from './use-theme.ts';

export default {
  title: 'Features',
} satisfies StoryDefault;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="mb-3 text-sm font-medium text-muted-foreground">{title}</h3>
      {children}
    </section>
  );
}

function ResolvedTheme() {
  const { preference, resolved } = useTheme();
  return (
    <div className="space-y-3">
      <ThemeToggleControl size="default" />
      <p className="text-sm text-muted-foreground">
        Preference: <code>{preference}</code> · resolved: <code>{resolved}</code>
      </p>
    </div>
  );
}

export const ThemeToggle: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <ThemeToggleControl />
    </Section>
    <Section title="With resolved theme">
      <ResolvedTheme />
    </Section>
  </div>
);
