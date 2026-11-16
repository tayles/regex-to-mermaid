import type { Story, StoryDefault } from '@ladle/react';
import { ArrowUpRightIcon, CloudIcon, FolderCodeIcon, SearchIcon } from 'lucide-react';
import { type ReactNode } from 'react';

import { Button } from './button.tsx';
import {
  Empty as EmptyComponent,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from './empty.tsx';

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

export const Empty: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <EmptyComponent>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FolderCodeIcon />
          </EmptyMedia>
          <EmptyTitle>No projects yet</EmptyTitle>
          <EmptyDescription>
            You haven&apos;t created any projects yet. Get started by creating your first project.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex gap-2">
            <Button>Create project</Button>
            <Button variant="outline">Import project</Button>
          </div>
          <Button variant="link" size="sm" className="text-muted-foreground">
            Learn more <ArrowUpRightIcon />
          </Button>
        </EmptyContent>
      </EmptyComponent>
    </Section>
    <Section title="Outline">
      <EmptyComponent className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CloudIcon />
          </EmptyMedia>
          <EmptyTitle>Cloud storage empty</EmptyTitle>
          <EmptyDescription>
            Upload files to your cloud storage to access them anywhere.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" size="sm">
            Upload files
          </Button>
        </EmptyContent>
      </EmptyComponent>
    </Section>
    <Section title="Default media">
      <EmptyComponent>
        <EmptyHeader>
          <EmptyMedia>
            <SearchIcon className="size-10 text-muted-foreground" />
          </EmptyMedia>
          <EmptyTitle>No results found</EmptyTitle>
          <EmptyDescription>Try adjusting your search or filters.</EmptyDescription>
        </EmptyHeader>
      </EmptyComponent>
    </Section>
  </div>
);
