import type { Story, StoryDefault } from '@ladle/react';
import { type ReactNode } from 'react';

import { Button } from './button.tsx';
import { Toaster, createToastManager, useToastManager } from './toast.tsx';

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

function TypeButtons() {
  const manager = useToastManager();
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="outline"
        onClick={() => {
          manager.add({ title: 'Event created', description: 'Sunday, December 3 at 9:00 AM' });
        }}
      >
        Default
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          manager.add({ title: 'Changes saved', type: 'success' });
        }}
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          manager.add({
            title: 'Heads up',
            description: 'A new version is available.',
            type: 'info',
          });
        }}
      >
        Info
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          manager.add({ title: 'Storage almost full', type: 'warning' });
        }}
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          manager.add({ title: 'Upload failed', description: 'Please try again.', type: 'error' });
        }}
      >
        Error
      </Button>
    </div>
  );
}

function ActionButton() {
  const manager = useToastManager();
  return (
    <Button
      variant="outline"
      onClick={() => {
        const id = manager.add({
          title: 'Message archived',
          actionProps: {
            children: 'Undo',
            onClick: () => {
              manager.close(id);
            },
          },
        });
      }}
    >
      With action
    </Button>
  );
}

function PromiseButton() {
  const manager = useToastManager();
  return (
    <Button
      variant="outline"
      onClick={() => {
        void manager.promise(
          new Promise<string>((resolve) => {
            setTimeout(() => {
              resolve('report.pdf');
            }, 2000);
          }),
          {
            loading: { title: 'Generating report…' },
            success: (file: string) => ({ title: 'Report ready', description: file }),
            error: { title: 'Something went wrong' },
          },
        );
      }}
    >
      Promise
    </Button>
  );
}

const toastManager = createToastManager();

export const Toast: Story = () => (
  <Toaster toastManager={toastManager}>
    <div className="space-y-8">
      <Section title="Types">
        <TypeButtons />
      </Section>
      <Section title="With action">
        <ActionButton />
      </Section>
      <Section title="Loading (promise)">
        <PromiseButton />
      </Section>
    </div>
  </Toaster>
);
