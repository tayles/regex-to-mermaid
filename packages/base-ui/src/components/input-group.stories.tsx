import type { Story, StoryDefault } from '@ladle/react';
import { ArrowUpIcon, CopyIcon, InfoIcon, MailIcon, SearchIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';

import {
  InputGroup as InputGroupComponent,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from './input-group.tsx';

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

function CopyInputGroup() {
  const [copied, setCopied] = useState(false);
  return (
    <InputGroupComponent className="max-w-sm">
      <InputGroupInput aria-label="Share link" readOnly value="https://acme.dev/invite/abc123" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          aria-label="Copy"
          size="icon-xs"
          onClick={() => {
            setCopied(true);
          }}
        >
          <CopyIcon />
        </InputGroupButton>
        {copied ? <InputGroupText>Copied</InputGroupText> : null}
      </InputGroupAddon>
    </InputGroupComponent>
  );
}

export const InputGroup: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <InputGroupComponent className="max-w-sm">
        <InputGroupInput aria-label="Search" placeholder="Search..." />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
      </InputGroupComponent>
    </Section>
    <Section title="With text">
      <div className="flex max-w-sm flex-col gap-4">
        <InputGroupComponent>
          <InputGroupAddon>
            <InputGroupText>$</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput aria-label="Price" placeholder="0.00" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>USD</InputGroupText>
          </InputGroupAddon>
        </InputGroupComponent>
        <InputGroupComponent>
          <InputGroupAddon>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput aria-label="Domain" placeholder="example" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>.com</InputGroupText>
          </InputGroupAddon>
        </InputGroupComponent>
      </div>
    </Section>
    <Section title="With icon">
      <InputGroupComponent className="max-w-sm">
        <InputGroupAddon>
          <MailIcon />
        </InputGroupAddon>
        <InputGroupInput aria-label="Email" placeholder="you@example.com" type="email" />
        <InputGroupAddon align="inline-end">
          <InfoIcon />
        </InputGroupAddon>
      </InputGroupComponent>
    </Section>
    <Section title="With button">
      <CopyInputGroup />
    </Section>
    <Section title="Textarea">
      <InputGroupComponent className="max-w-md">
        <InputGroupTextarea aria-label="Message" placeholder="Ask, search or chat..." />
        <InputGroupAddon align="block-end">
          <InputGroupText>0 / 280</InputGroupText>
          <InputGroupButton
            aria-label="Send"
            className="ml-auto rounded-full"
            size="icon-xs"
            variant="default"
          >
            <ArrowUpIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroupComponent>
    </Section>
    <Section title="Disabled">
      <InputGroupComponent className="max-w-sm" data-disabled="true">
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search" disabled placeholder="Disabled" />
      </InputGroupComponent>
    </Section>
    <Section title="Invalid">
      <InputGroupComponent className="max-w-sm">
        <InputGroupAddon>
          <MailIcon />
        </InputGroupAddon>
        <InputGroupInput aria-invalid aria-label="Email" defaultValue="not-an-email" />
      </InputGroupComponent>
    </Section>
  </div>
);
