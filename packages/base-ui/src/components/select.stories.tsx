import type { Story, StoryDefault } from '@ladle/react';
import { AppleIcon, CherryIcon, CitrusIcon, GrapeIcon } from 'lucide-react';
import * as React from 'react';

import {
  Select as BaseSelect,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './select.tsx';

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

const fruits = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Blueberry', value: 'blueberry' },
  { label: 'Grapes', value: 'grapes' },
  { label: 'Pineapple', value: 'pineapple' },
];

const timezones = [
  {
    group: 'North America',
    items: [
      { label: 'Eastern (EST)', value: 'est' },
      { label: 'Central (CST)', value: 'cst' },
      { label: 'Pacific (PST)', value: 'pst' },
    ],
  },
  {
    group: 'Europe',
    items: [
      { label: 'Greenwich (GMT)', value: 'gmt' },
      { label: 'Central European (CET)', value: 'cet' },
    ],
  },
];

const iconFruits = [
  { label: 'Apple', value: 'apple', icon: AppleIcon },
  { label: 'Cherry', value: 'cherry', icon: CherryIcon },
  { label: 'Lemon', value: 'lemon', icon: CitrusIcon },
  { label: 'Grape', value: 'grape', icon: GrapeIcon },
];

function FruitItems({ disabledValue }: { disabledValue?: string }) {
  return fruits.map((fruit) => (
    <SelectItem key={fruit.value} value={fruit.value} disabled={fruit.value === disabledValue}>
      {fruit.label}
    </SelectItem>
  ));
}

function ControlledSelect() {
  const [value, setValue] = React.useState<string | null>('blueberry');
  return (
    <div className="flex flex-col gap-3">
      <BaseSelect items={fruits} value={value} onValueChange={setValue}>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <FruitItems />
        </SelectContent>
      </BaseSelect>
      <p className="text-sm text-muted-foreground">Value: {value ?? 'none'}</p>
    </div>
  );
}

export const Select: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <BaseSelect items={fruits}>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fruits</SelectLabel>
            <FruitItems />
          </SelectGroup>
        </SelectContent>
      </BaseSelect>
    </Section>
    <Section title="Sizes">
      <div className="flex items-center gap-3">
        {(['sm', 'default'] as const).map((size) => (
          <BaseSelect key={size} items={fruits} defaultValue="apple">
            <SelectTrigger size={size} className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <FruitItems />
            </SelectContent>
          </BaseSelect>
        ))}
      </div>
    </Section>
    <Section title="Groups">
      <BaseSelect items={timezones.flatMap((zone) => zone.items)}>
        <SelectTrigger className="w-64">
          <SelectValue placeholder="Select a timezone" />
        </SelectTrigger>
        <SelectContent>
          {timezones.map((zone, index) => (
            <React.Fragment key={zone.group}>
              {index > 0 && <SelectSeparator />}
              <SelectGroup>
                <SelectLabel>{zone.group}</SelectLabel>
                {zone.items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </React.Fragment>
          ))}
        </SelectContent>
      </BaseSelect>
    </Section>
    <Section title="With icon">
      <BaseSelect items={iconFruits} defaultValue="cherry">
        <SelectTrigger className="w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {iconFruits.map(({ icon: Icon, label, value }) => (
            <SelectItem key={value} value={value}>
              <Icon />
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </BaseSelect>
    </Section>
    <Section title="Disabled">
      <div className="flex items-center gap-3">
        <BaseSelect items={fruits} disabled>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Disabled" />
          </SelectTrigger>
          <SelectContent>
            <FruitItems />
          </SelectContent>
        </BaseSelect>
        <BaseSelect items={fruits}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Disabled item" />
          </SelectTrigger>
          <SelectContent>
            <FruitItems disabledValue="banana" />
          </SelectContent>
        </BaseSelect>
      </div>
    </Section>
    <Section title="Invalid">
      <BaseSelect items={fruits}>
        <SelectTrigger className="w-48" aria-invalid>
          <SelectValue placeholder="Required" />
        </SelectTrigger>
        <SelectContent>
          <FruitItems />
        </SelectContent>
      </BaseSelect>
    </Section>
    <Section title="Controlled">
      <ControlledSelect />
    </Section>
  </div>
);
