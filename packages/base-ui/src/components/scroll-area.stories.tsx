import type { Story, StoryDefault } from '@ladle/react';
import type * as React from 'react';

import { ScrollArea as BaseScrollArea, ScrollBar } from './scroll-area.tsx';
import { Separator } from './separator.tsx';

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

const tags = Array.from({ length: 50 }, (_, index) => `v1.2.0-beta.${50 - index}`);

const artworks = [
  { artist: 'Ornella Binni', color: 'bg-rose-200' },
  { artist: 'Tom Byrom', color: 'bg-amber-200' },
  { artist: 'Vladimir Malyavko', color: 'bg-emerald-200' },
  { artist: 'Annie Spratt', color: 'bg-sky-200' },
  { artist: 'Pawel Czerwinski', color: 'bg-violet-200' },
];

export const ScrollArea: Story = () => (
  <div className="space-y-8">
    <Section title="Vertical">
      <BaseScrollArea className="h-72 w-48 rounded-md border">
        <div className="p-4">
          <h4 className="mb-4 text-sm leading-none font-medium">Tags</h4>
          {tags.map((tag) => (
            <div key={tag}>
              <div className="text-sm">{tag}</div>
              <Separator className="my-2" />
            </div>
          ))}
        </div>
      </BaseScrollArea>
    </Section>
    <Section title="Horizontal">
      <BaseScrollArea className="w-96 rounded-md border whitespace-nowrap">
        <div className="flex w-max gap-4 p-4">
          {artworks.map((artwork) => (
            <figure key={artwork.artist} className="shrink-0">
              <div className={`h-40 w-32 rounded-md ${artwork.color}`} />
              <figcaption className="pt-2 text-xs text-muted-foreground">
                Photo by <span className="font-semibold text-foreground">{artwork.artist}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </BaseScrollArea>
    </Section>
    <Section title="Long text">
      <BaseScrollArea className="h-48 w-80 rounded-md border">
        <div className="flex flex-col gap-3 p-4 text-sm">
          {Array.from({ length: 8 }, (_, index) => (
            <p key={index}>
              Paragraph {index + 1}. Base UI scroll areas provide custom, styleable scrollbars while
              keeping native scrolling behaviour and keyboard accessibility intact.
            </p>
          ))}
        </div>
      </BaseScrollArea>
    </Section>
  </div>
);
