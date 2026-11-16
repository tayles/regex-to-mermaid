import type { Story, StoryDefault } from '@ladle/react';
import { CreditCardIcon, LockIcon, UserIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';

import { Tabs as TabsComponent, TabsContent, TabsList, TabsTrigger } from './tabs.tsx';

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

const panels = (
  <>
    <TabsContent value="account">Make changes to your account here.</TabsContent>
    <TabsContent value="password">Change your password here.</TabsContent>
    <TabsContent value="billing">Manage your billing details.</TabsContent>
  </>
);

const triggers = (
  <>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
    <TabsTrigger value="billing">Billing</TabsTrigger>
  </>
);

function ControlledTabs() {
  const [value, setValue] = useState<string>('password');
  return (
    <div className="flex max-w-md flex-col gap-3">
      <TabsComponent
        value={value}
        onValueChange={(next) => {
          setValue(String(next));
        }}
      >
        <TabsList>{triggers}</TabsList>
        {panels}
      </TabsComponent>
      <p className="text-sm text-muted-foreground">Active tab: {value}</p>
    </div>
  );
}

export const Tabs: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <TabsComponent defaultValue="account" className="max-w-md">
        <TabsList>{triggers}</TabsList>
        {panels}
      </TabsComponent>
    </Section>
    <Section title="Line">
      <TabsComponent defaultValue="account" className="max-w-md">
        <TabsList variant="line">{triggers}</TabsList>
        {panels}
      </TabsComponent>
    </Section>
    <Section title="With icons">
      <TabsComponent defaultValue="account" className="max-w-md">
        <TabsList>
          <TabsTrigger value="account">
            <UserIcon />
            Account
          </TabsTrigger>
          <TabsTrigger value="password">
            <LockIcon />
            Password
          </TabsTrigger>
          <TabsTrigger value="billing">
            <CreditCardIcon />
            Billing
          </TabsTrigger>
        </TabsList>
        {panels}
      </TabsComponent>
    </Section>
    <Section title="Vertical">
      <TabsComponent defaultValue="account" orientation="vertical" className="max-w-md">
        <TabsList>{triggers}</TabsList>
        {panels}
      </TabsComponent>
    </Section>
    <Section title="Disabled">
      <TabsComponent defaultValue="account" className="max-w-md">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="billing" disabled>
            Billing
          </TabsTrigger>
        </TabsList>
        {panels}
      </TabsComponent>
    </Section>
    <Section title="Controlled">
      <ControlledTabs />
    </Section>
  </div>
);
