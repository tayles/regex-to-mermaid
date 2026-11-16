import type { Story, StoryDefault } from '@ladle/react';
import { InfoIcon, PlusIcon } from 'lucide-react';
import { type ReactNode } from 'react';

import { Button } from './button.tsx';
import { Kbd } from './kbd.tsx';
import {
  Tooltip as TooltipComponent,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './tooltip.tsx';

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

export const Tooltip: Story = () => (
  <TooltipProvider>
    <div className="space-y-8 p-12">
      <Section title="Default">
        <TooltipComponent>
          <TooltipTrigger render={<Button variant="outline" />}>Hover</TooltipTrigger>
          <TooltipContent>Add to library</TooltipContent>
        </TooltipComponent>
      </Section>
      <Section title="Sides">
        <div className="flex flex-wrap gap-3">
          {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
            <TooltipComponent key={side}>
              <TooltipTrigger render={<Button variant="outline" />}>{side}</TooltipTrigger>
              <TooltipContent side={side}>Tooltip on {side}</TooltipContent>
            </TooltipComponent>
          ))}
        </div>
      </Section>
      <Section title="Icon button">
        <TooltipComponent>
          <TooltipTrigger render={<Button size="icon" variant="outline" aria-label="Add item" />}>
            <PlusIcon />
          </TooltipTrigger>
          <TooltipContent>Add item</TooltipContent>
        </TooltipComponent>
      </Section>
      <Section title="With keyboard shortcut">
        <TooltipComponent>
          <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Info" />}>
            <InfoIcon />
          </TooltipTrigger>
          <TooltipContent>
            Show details <Kbd>⌘I</Kbd>
          </TooltipContent>
        </TooltipComponent>
      </Section>
      <Section title="Open by default">
        <TooltipComponent defaultOpen>
          <TooltipTrigger render={<Button variant="outline" />}>Always visible</TooltipTrigger>
          <TooltipContent>I start open</TooltipContent>
        </TooltipComponent>
      </Section>
    </div>
  </TooltipProvider>
);
