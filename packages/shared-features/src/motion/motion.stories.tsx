import type { Story, StoryDefault } from '@ladle/react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@regex-to-mermaid/base-ui/components/card';
import type { ReactNode } from 'react';

import { FadeIn, MotionRoot } from './FadeIn.tsx';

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

export const Motion: Story = () => (
  <div className="space-y-8">
    <Section title="Staggered fade-in">
      <MotionRoot>
        <ul className="grid gap-3 sm:grid-cols-3">
          {['One', 'Two', 'Three'].map((label, i) => (
            <FadeIn key={label} as="li" delay={i * 0.1}>
              <Card>
                <CardHeader>
                  <CardTitle>{label}</CardTitle>
                </CardHeader>
                <CardContent>Fades in with a slight rise. Respects reduced motion.</CardContent>
              </Card>
            </FadeIn>
          ))}
        </ul>
      </MotionRoot>
    </Section>
  </div>
);
