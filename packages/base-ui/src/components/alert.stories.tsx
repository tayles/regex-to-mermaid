import type { Story, StoryDefault } from '@ladle/react';
import { AlertCircleIcon, CheckCircle2Icon, InfoIcon } from 'lucide-react';
import { type ReactNode } from 'react';

import { Alert as AlertComponent, AlertAction, AlertDescription, AlertTitle } from './alert.tsx';
import { Button } from './button.tsx';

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

export const Alert: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <AlertComponent className="max-w-md">
        <InfoIcon />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
      </AlertComponent>
    </Section>
    <Section title="Variants">
      <div className="flex max-w-md flex-col gap-4">
        <AlertComponent>
          <CheckCircle2Icon />
          <AlertTitle>Success! Your changes have been saved</AlertTitle>
          <AlertDescription>This is an alert with an icon, title and description.</AlertDescription>
        </AlertComponent>
        <AlertComponent variant="destructive">
          <AlertCircleIcon />
          <AlertTitle>Unable to process your payment.</AlertTitle>
          <AlertDescription>
            <p>Please verify your billing information and try again.</p>
            <ul className="list-inside list-disc text-sm">
              <li>Check your card details</li>
              <li>Ensure sufficient funds</li>
              <li>Verify billing address</li>
            </ul>
          </AlertDescription>
        </AlertComponent>
      </div>
    </Section>
    <Section title="Title only">
      <AlertComponent className="max-w-md">
        <InfoIcon />
        <AlertTitle>This alert has a title and an icon. No description.</AlertTitle>
      </AlertComponent>
    </Section>
    <Section title="With action">
      <AlertComponent className="max-w-md">
        <InfoIcon />
        <AlertTitle>New version available</AlertTitle>
        <AlertDescription>Reload the page to get the latest features.</AlertDescription>
        <AlertAction>
          <Button size="xs" variant="outline">
            Reload
          </Button>
        </AlertAction>
      </AlertComponent>
    </Section>
  </div>
);
