import type { Story, StoryDefault } from '@ladle/react';
import type * as React from 'react';

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './resizable.tsx';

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

export const Resizable: Story = () => (
  <div className="space-y-8">
    <Section title="Nested">
      <ResizablePanelGroup
        orientation="horizontal"
        className="max-w-md rounded-lg border md:min-w-md"
      >
        <ResizablePanel defaultSize="50%">
          <div className="flex h-48 items-center justify-center p-6">
            <span className="font-semibold">One</span>
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize="50%">
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize="25%">
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">Two</span>
              </div>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize="75%">
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">Three</span>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </Section>
    <Section title="Vertical">
      <ResizablePanelGroup orientation="vertical" className="h-72 max-w-md rounded-lg border">
        <ResizablePanel defaultSize="25%">
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Header</span>
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize="75%">
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Content</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </Section>
    <Section title="With handle">
      <ResizablePanelGroup orientation="horizontal" className="h-48 max-w-md rounded-lg border">
        <ResizablePanel defaultSize="25%" minSize="15%">
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Sidebar</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="75%">
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Content</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </Section>
    <Section title="Disabled">
      <ResizablePanelGroup orientation="horizontal" className="h-48 max-w-md rounded-lg border">
        <ResizablePanel defaultSize="50%">
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Fixed</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle disabled />
        <ResizablePanel defaultSize="50%">
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Fixed</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </Section>
  </div>
);
