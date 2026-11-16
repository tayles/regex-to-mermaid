import type { Story, StoryDefault } from '@ladle/react';
import { type ReactNode, useState } from 'react';

import {
  Combobox as ComboboxComponent,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxValue,
  useComboboxAnchor,
} from './combobox.tsx';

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

const frameworks = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro'];

interface TimezoneGroup {
  value: string;
  items: string[];
}

const timezones: TimezoneGroup[] = [
  { value: 'Americas', items: ['New York', 'Toronto', 'Los Angeles', 'São Paulo'] },
  { value: 'Europe', items: ['London', 'Paris', 'Berlin'] },
  { value: 'Asia', items: ['Tokyo', 'Singapore', 'Mumbai'] },
];

function renderItem(item: string) {
  return (
    <ComboboxItem key={item} value={item}>
      {item}
    </ComboboxItem>
  );
}

function MultipleCombobox() {
  const anchor = useComboboxAnchor();
  return (
    <ComboboxComponent items={frameworks} multiple defaultValue={['Astro', 'Remix']}>
      <ComboboxChips ref={anchor} className="w-full max-w-sm">
        <ComboboxValue>
          {(values: string[]) => (
            <>
              {values.map((value) => (
                <ComboboxChip key={value}>{value}</ComboboxChip>
              ))}
              <ComboboxChipsInput aria-label="Frameworks" placeholder="Add framework" />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>No framework found.</ComboboxEmpty>
        <ComboboxList>{renderItem}</ComboboxList>
      </ComboboxContent>
    </ComboboxComponent>
  );
}

function ControlledCombobox() {
  const [value, setValue] = useState<string | null>('Next.js');
  return (
    <div className="flex flex-col gap-2">
      <ComboboxComponent items={frameworks} value={value} onValueChange={setValue}>
        <ComboboxInput aria-label="Framework" placeholder="Select a framework" showClear />
        <ComboboxContent>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxList>{renderItem}</ComboboxList>
        </ComboboxContent>
      </ComboboxComponent>
      <p className="text-sm text-muted-foreground">Selected: {value ?? '(none)'}</p>
    </div>
  );
}

export const Combobox: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <ComboboxComponent items={frameworks}>
        <ComboboxInput aria-label="Framework" placeholder="Select a framework" />
        <ComboboxContent>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxList>{renderItem}</ComboboxList>
        </ComboboxContent>
      </ComboboxComponent>
    </Section>
    <Section title="With clear">
      <ComboboxComponent items={frameworks} defaultValue="Astro">
        <ComboboxInput aria-label="Framework" placeholder="Select a framework" showClear />
        <ComboboxContent>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxList>{renderItem}</ComboboxList>
        </ComboboxContent>
      </ComboboxComponent>
    </Section>
    <Section title="Groups">
      <ComboboxComponent items={timezones}>
        <ComboboxInput aria-label="Timezone" placeholder="Select a city" />
        <ComboboxContent>
          <ComboboxEmpty>No city found.</ComboboxEmpty>
          <ComboboxList>
            {(group: TimezoneGroup, index: number) => (
              <ComboboxGroup key={group.value} items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>{renderItem}</ComboboxCollection>
                {index < timezones.length - 1 ? <ComboboxSeparator /> : null}
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </ComboboxComponent>
    </Section>
    <Section title="Multiple">
      <MultipleCombobox />
    </Section>
    <Section title="Disabled">
      <ComboboxComponent items={frameworks}>
        <ComboboxInput aria-label="Framework" disabled placeholder="Disabled" />
        <ComboboxContent>
          <ComboboxList>{renderItem}</ComboboxList>
        </ComboboxContent>
      </ComboboxComponent>
    </Section>
    <Section title="Invalid">
      <ComboboxComponent items={frameworks}>
        <ComboboxInput aria-invalid aria-label="Framework" placeholder="Required" />
        <ComboboxContent>
          <ComboboxList>{renderItem}</ComboboxList>
        </ComboboxContent>
      </ComboboxComponent>
    </Section>
    <Section title="Controlled">
      <ControlledCombobox />
    </Section>
  </div>
);
