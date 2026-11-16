import type { Story, StoryDefault } from '@ladle/react';
import { type ReactNode, useState } from 'react';

import { Slider as SliderComponent } from './slider.tsx';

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

function ControlledSlider() {
  const [value, setValue] = useState<number[]>([30]);
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <SliderComponent
        aria-label="Brightness"
        value={value}
        onValueChange={(next) => {
          setValue(Array.isArray(next) ? [...next] : [next]);
        }}
      />
      <p className="text-sm text-muted-foreground">Brightness: {value.join(', ')}</p>
    </div>
  );
}

export const Slider: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <div className="max-w-sm">
        <SliderComponent aria-label="Volume" defaultValue={[50]} />
      </div>
    </Section>
    <Section title="Range">
      <div className="max-w-sm">
        <SliderComponent aria-label="Price range" defaultValue={[25, 75]} />
      </div>
    </Section>
    <Section title="Steps">
      <div className="max-w-sm">
        <SliderComponent aria-label="Rating" defaultValue={[3]} min={0} max={5} step={1} />
      </div>
    </Section>
    <Section title="Controlled">
      <ControlledSlider />
    </Section>
    <Section title="Vertical">
      <div className="flex h-48 gap-8">
        <SliderComponent aria-label="Bass" orientation="vertical" defaultValue={[40]} />
        <SliderComponent aria-label="Treble" orientation="vertical" defaultValue={[70]} />
      </div>
    </Section>
    <Section title="Disabled">
      <div className="max-w-sm">
        <SliderComponent aria-label="Disabled" defaultValue={[40]} disabled />
      </div>
    </Section>
  </div>
);
