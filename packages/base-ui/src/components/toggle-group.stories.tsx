import type { Story, StoryDefault } from '@ladle/react';
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';

import { ToggleGroup as ToggleGroupComponent, ToggleGroupItem } from './toggle-group.tsx';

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

const alignmentItems = (
  <>
    <ToggleGroupItem value="left" aria-label="Align left">
      <AlignLeftIcon />
    </ToggleGroupItem>
    <ToggleGroupItem value="center" aria-label="Align center">
      <AlignCenterIcon />
    </ToggleGroupItem>
    <ToggleGroupItem value="right" aria-label="Align right">
      <AlignRightIcon />
    </ToggleGroupItem>
  </>
);

const formattingItems = (
  <>
    <ToggleGroupItem value="bold" aria-label="Bold">
      <BoldIcon />
    </ToggleGroupItem>
    <ToggleGroupItem value="italic" aria-label="Italic">
      <ItalicIcon />
    </ToggleGroupItem>
    <ToggleGroupItem value="underline" aria-label="Underline">
      <UnderlineIcon />
    </ToggleGroupItem>
  </>
);

function ControlledToggleGroup() {
  const [value, setValue] = useState<string[]>(['center']);
  return (
    <div className="flex flex-col gap-3">
      <ToggleGroupComponent
        aria-label="Text alignment"
        variant="outline"
        value={value}
        onValueChange={(next) => {
          setValue(next.map(String));
        }}
      >
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroupComponent>
      <p className="text-sm text-muted-foreground">Selected: {value.join(', ') || 'none'}</p>
    </div>
  );
}

export const ToggleGroup: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <ToggleGroupComponent aria-label="Text alignment" defaultValue={['left']}>
        {alignmentItems}
      </ToggleGroupComponent>
    </Section>
    <Section title="Multiple">
      <ToggleGroupComponent aria-label="Text formatting" multiple variant="outline" spacing={0}>
        {formattingItems}
      </ToggleGroupComponent>
    </Section>
    <Section title="Sizes">
      <div className="flex flex-col gap-4">
        {(['sm', 'default', 'lg'] as const).map((size) => (
          <ToggleGroupComponent
            key={size}
            aria-label={`Size ${size}`}
            size={size}
            variant="outline"
          >
            {formattingItems}
          </ToggleGroupComponent>
        ))}
      </div>
    </Section>
    <Section title="Vertical">
      <ToggleGroupComponent
        aria-label="Text alignment"
        orientation="vertical"
        variant="outline"
        spacing={0}
      >
        <ToggleGroupItem value="left">
          <AlignLeftIcon />
          Left
        </ToggleGroupItem>
        <ToggleGroupItem value="center">
          <AlignCenterIcon />
          Center
        </ToggleGroupItem>
        <ToggleGroupItem value="right">
          <AlignRightIcon />
          Right
        </ToggleGroupItem>
      </ToggleGroupComponent>
    </Section>
    <Section title="Controlled">
      <ControlledToggleGroup />
    </Section>
    <Section title="Disabled">
      <ToggleGroupComponent aria-label="Text alignment" disabled variant="outline">
        {alignmentItems}
      </ToggleGroupComponent>
    </Section>
  </div>
);
