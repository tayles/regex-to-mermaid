import type { Story, StoryDefault } from '@ladle/react';
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  MinusIcon,
  PlusIcon,
} from 'lucide-react';
import { type ReactNode } from 'react';

import {
  ButtonGroup as ButtonGroupComponent,
  ButtonGroupSeparator,
  ButtonGroupText,
} from './button-group.tsx';
import { Button } from './button.tsx';
import { Input } from './input.tsx';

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

export const ButtonGroup: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <ButtonGroupComponent aria-label="Pagination">
        <Button variant="outline">
          <ArrowLeftIcon /> Previous
        </Button>
        <Button variant="outline">
          Next <ArrowRightIcon />
        </Button>
      </ButtonGroupComponent>
    </Section>
    <Section title="Orientation">
      <div className="flex gap-8">
        <ButtonGroupComponent aria-label="Alignment">
          <Button variant="outline" size="icon" aria-label="Align left">
            <AlignLeftIcon />
          </Button>
          <Button variant="outline" size="icon" aria-label="Align center">
            <AlignCenterIcon />
          </Button>
          <Button variant="outline" size="icon" aria-label="Align right">
            <AlignRightIcon />
          </Button>
        </ButtonGroupComponent>
        <ButtonGroupComponent aria-label="Zoom" orientation="vertical">
          <Button variant="outline" size="icon" aria-label="Zoom in">
            <PlusIcon />
          </Button>
          <Button variant="outline" size="icon" aria-label="Zoom out">
            <MinusIcon />
          </Button>
        </ButtonGroupComponent>
      </div>
    </Section>
    <Section title="Sizes">
      <div className="flex flex-col items-start gap-4">
        <ButtonGroupComponent aria-label="Small">
          <Button variant="outline" size="sm">
            Small
          </Button>
          <Button variant="outline" size="sm">
            Button
          </Button>
          <Button variant="outline" size="sm">
            Group
          </Button>
        </ButtonGroupComponent>
        <ButtonGroupComponent aria-label="Default">
          <Button variant="outline">Default</Button>
          <Button variant="outline">Button</Button>
          <Button variant="outline">Group</Button>
        </ButtonGroupComponent>
        <ButtonGroupComponent aria-label="Large">
          <Button variant="outline" size="lg">
            Large
          </Button>
          <Button variant="outline" size="lg">
            Button
          </Button>
          <Button variant="outline" size="lg">
            Group
          </Button>
        </ButtonGroupComponent>
      </div>
    </Section>
    <Section title="With separator">
      <ButtonGroupComponent aria-label="Actions">
        <Button>Save</Button>
        <ButtonGroupSeparator />
        <Button size="icon" aria-label="More save options">
          <ChevronDownIcon />
        </Button>
      </ButtonGroupComponent>
    </Section>
    <Section title="With text">
      <ButtonGroupComponent aria-label="Website">
        <ButtonGroupText>https://</ButtonGroupText>
        <Input aria-label="Domain" placeholder="example.com" />
        <Button variant="outline">Visit</Button>
      </ButtonGroupComponent>
    </Section>
    <Section title="Nested">
      <ButtonGroupComponent aria-label="Toolbar">
        <ButtonGroupComponent aria-label="History">
          <Button variant="outline" size="icon" aria-label="Back">
            <ArrowLeftIcon />
          </Button>
          <Button variant="outline" size="icon" aria-label="Forward">
            <ArrowRightIcon />
          </Button>
        </ButtonGroupComponent>
        <ButtonGroupComponent aria-label="Pages">
          <Button variant="outline">1</Button>
          <Button variant="outline">2</Button>
          <Button variant="outline">3</Button>
        </ButtonGroupComponent>
      </ButtonGroupComponent>
    </Section>
  </div>
);
