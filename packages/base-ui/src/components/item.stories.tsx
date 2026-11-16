import type { Story, StoryDefault } from '@ladle/react';
import {
  BadgeCheckIcon,
  ChevronRightIcon,
  InboxIcon,
  PlusIcon,
  ShieldAlertIcon,
} from 'lucide-react';
import type * as React from 'react';

import { Button } from './button.tsx';
import {
  Item as BaseItem,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from './item.tsx';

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

const people = [
  { name: 'Alice Johnson', email: 'alice@example.com' },
  { name: 'Bob Smith', email: 'bob@example.com' },
  { name: 'Carol White', email: 'carol@example.com' },
];

export const Item: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <div className="w-96">
        <BaseItem>
          <ItemContent>
            <ItemTitle>Basic item</ItemTitle>
            <ItemDescription>A simple item with a title and description.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm">
              Action
            </Button>
          </ItemActions>
        </BaseItem>
      </div>
    </Section>
    <Section title="Variants">
      <div className="flex w-96 flex-col gap-4">
        {(['default', 'outline', 'muted'] as const).map((variant) => (
          <BaseItem key={variant} variant={variant}>
            <ItemContent>
              <ItemTitle className="capitalize">{variant} variant</ItemTitle>
              <ItemDescription>Item rendered with the {variant} variant.</ItemDescription>
            </ItemContent>
          </BaseItem>
        ))}
      </div>
    </Section>
    <Section title="Sizes">
      <div className="flex w-96 flex-col gap-4">
        {(['default', 'sm', 'xs'] as const).map((size) => (
          <BaseItem key={size} variant="outline" size={size}>
            <ItemMedia variant="icon">
              <InboxIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Size: {size}</ItemTitle>
            </ItemContent>
          </BaseItem>
        ))}
      </div>
    </Section>
    <Section title="With icon">
      <div className="w-96">
        <BaseItem variant="outline">
          <ItemMedia variant="icon">
            <ShieldAlertIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Security alert</ItemTitle>
            <ItemDescription>New login detected from an unknown device.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="outline">
              Review
            </Button>
          </ItemActions>
        </BaseItem>
      </div>
    </Section>
    <Section title="As link">
      <div className="w-96">
        <BaseItem
          variant="outline"
          size="sm"
          render={({ children, ...props }) => (
            <a href="#profile" {...props}>
              {children}
            </a>
          )}
        >
          <ItemMedia variant="icon">
            <BadgeCheckIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Your profile has been verified.</ItemTitle>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon className="size-4" />
          </ItemActions>
        </BaseItem>
      </div>
    </Section>
    <Section title="Group">
      <div className="w-96">
        <ItemGroup>
          {people.map((person, index) => (
            <div key={person.email} role="none">
              {index > 0 && <ItemSeparator />}
              <BaseItem role="listitem">
                <ItemMedia variant="image">
                  <div className="flex size-full items-center justify-center bg-muted text-xs font-medium">
                    {person.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </div>
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{person.name}</ItemTitle>
                  <ItemDescription>{person.email}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Button variant="ghost" size="icon" aria-label={`Invite ${person.name}`}>
                    <PlusIcon />
                  </Button>
                </ItemActions>
              </BaseItem>
            </div>
          ))}
        </ItemGroup>
      </div>
    </Section>
    <Section title="With header and footer">
      <div className="w-96">
        <BaseItem variant="outline">
          <ItemHeader>
            <span className="text-xs text-muted-foreground">Project</span>
            <span className="text-xs text-muted-foreground">Updated 2h ago</span>
          </ItemHeader>
          <ItemContent>
            <ItemTitle>Design system</ItemTitle>
            <ItemDescription>Shared components built on Base UI primitives.</ItemDescription>
          </ItemContent>
          <ItemFooter>
            <span className="text-xs text-muted-foreground">12 components</span>
            <Button size="xs" variant="outline">
              Open
            </Button>
          </ItemFooter>
        </BaseItem>
      </div>
    </Section>
  </div>
);
