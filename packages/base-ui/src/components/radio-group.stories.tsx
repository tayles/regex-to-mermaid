import type { Story, StoryDefault } from '@ladle/react';
import * as React from 'react';

import { Label } from './label.tsx';
import { RadioGroup as BaseRadioGroup, RadioGroupItem } from './radio-group.tsx';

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

const options = [
  { value: 'default', label: 'Default' },
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'compact', label: 'Compact' },
];

function ControlledRadioGroup() {
  const [value, setValue] = React.useState<unknown>('compact');
  return (
    <div className="flex flex-col gap-4">
      <BaseRadioGroup value={value} onValueChange={setValue} aria-label="Density" className="w-fit">
        {options.map((option) => (
          <Label key={option.value}>
            <RadioGroupItem value={option.value} />
            {option.label}
          </Label>
        ))}
      </BaseRadioGroup>
      <p className="text-sm text-muted-foreground">Selected: {String(value)}</p>
    </div>
  );
}

export const RadioGroup: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <BaseRadioGroup defaultValue="comfortable" aria-label="Density" className="w-fit">
        {options.map((option) => (
          <Label key={option.value}>
            <RadioGroupItem value={option.value} />
            {option.label}
          </Label>
        ))}
      </BaseRadioGroup>
    </Section>
    <Section title="Horizontal">
      <BaseRadioGroup defaultValue="default" aria-label="Density" className="flex w-fit gap-6">
        {options.map((option) => (
          <Label key={option.value}>
            <RadioGroupItem value={option.value} />
            {option.label}
          </Label>
        ))}
      </BaseRadioGroup>
    </Section>
    <Section title="Disabled">
      <div className="flex gap-12">
        <BaseRadioGroup defaultValue="default" aria-label="Disabled item" className="w-fit">
          <Label>
            <RadioGroupItem value="default" />
            Enabled
          </Label>
          <Label>
            <RadioGroupItem value="disabled" disabled />
            Disabled item
          </Label>
        </BaseRadioGroup>
        <BaseRadioGroup
          defaultValue="default"
          disabled
          aria-label="Disabled group"
          className="w-fit"
        >
          {options.map((option) => (
            <Label key={option.value}>
              <RadioGroupItem value={option.value} />
              {option.label}
            </Label>
          ))}
        </BaseRadioGroup>
      </div>
    </Section>
    <Section title="Invalid">
      <BaseRadioGroup aria-label="Required choice" className="w-fit">
        {options.map((option) => (
          <Label key={option.value}>
            <RadioGroupItem value={option.value} aria-invalid />
            {option.label}
          </Label>
        ))}
      </BaseRadioGroup>
    </Section>
    <Section title="Controlled">
      <ControlledRadioGroup />
    </Section>
  </div>
);
