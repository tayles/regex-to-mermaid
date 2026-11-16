import type { Story, StoryDefault } from '@ladle/react';
import { type ReactNode } from 'react';

import { Button } from './button.tsx';
import { Checkbox } from './checkbox.tsx';
import {
  Field as FieldComponent,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from './field.tsx';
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

export const Field: Story = () => (
  <div className="space-y-8">
    <Section title="Default">
      <FieldComponent className="max-w-sm">
        <FieldLabel htmlFor="field-username">Username</FieldLabel>
        <Input id="field-username" aria-describedby="field-username-desc" placeholder="ada" />
        <FieldDescription id="field-username-desc">Choose a unique username.</FieldDescription>
      </FieldComponent>
    </Section>
    <Section title="Invalid">
      <FieldComponent className="max-w-sm" data-invalid="true">
        <FieldLabel htmlFor="field-email">Email</FieldLabel>
        <Input id="field-email" aria-invalid defaultValue="not-an-email" />
        <FieldError errors={[{ message: 'Enter a valid email address.' }]} />
      </FieldComponent>
    </Section>
    <Section title="Multiple errors">
      <FieldComponent className="max-w-sm" data-invalid="true">
        <FieldLabel htmlFor="field-password">Password</FieldLabel>
        <Input id="field-password" aria-invalid type="password" defaultValue="abc" />
        <FieldError
          errors={[
            { message: 'Must be at least 8 characters.' },
            { message: 'Must contain a number.' },
          ]}
        />
      </FieldComponent>
    </Section>
    <Section title="Disabled">
      <FieldComponent className="max-w-sm" data-disabled="true">
        <FieldLabel htmlFor="field-disabled">Organisation</FieldLabel>
        <Input id="field-disabled" disabled defaultValue="Acme Inc." />
        <FieldDescription>Contact an admin to change this.</FieldDescription>
      </FieldComponent>
    </Section>
    <Section title="Horizontal">
      <FieldGroup className="max-w-sm">
        <FieldComponent orientation="horizontal">
          <Checkbox id="field-marketing" />
          <FieldContent>
            <FieldLabel htmlFor="field-marketing">Marketing emails</FieldLabel>
            <FieldDescription>Receive emails about new products and features.</FieldDescription>
          </FieldContent>
        </FieldComponent>
        <FieldComponent orientation="horizontal">
          <Checkbox id="field-security" defaultChecked />
          <FieldContent>
            <FieldLabel htmlFor="field-security">Security emails</FieldLabel>
            <FieldDescription>Receive emails about your account security.</FieldDescription>
          </FieldContent>
        </FieldComponent>
      </FieldGroup>
    </Section>
    <Section title="Form">
      <form className="max-w-md" onSubmit={(event) => event.preventDefault()}>
        <FieldSet>
          <FieldLegend>Payment method</FieldLegend>
          <FieldDescription>All transactions are secure and encrypted.</FieldDescription>
          <FieldGroup>
            <FieldComponent>
              <FieldLabel htmlFor="field-card-name">Name on card</FieldLabel>
              <Input id="field-card-name" placeholder="Ada Lovelace" />
            </FieldComponent>
            <div className="grid grid-cols-2 gap-4">
              <FieldComponent>
                <FieldLabel htmlFor="field-city">City</FieldLabel>
                <Input id="field-city" placeholder="London" />
              </FieldComponent>
              <FieldComponent>
                <FieldLabel htmlFor="field-postcode">Postcode</FieldLabel>
                <Input id="field-postcode" placeholder="N1 9GU" />
              </FieldComponent>
            </div>
            <FieldSeparator>Billing</FieldSeparator>
            <FieldComponent orientation="horizontal">
              <Checkbox id="field-same-address" defaultChecked />
              <FieldTitle>Same as shipping address</FieldTitle>
            </FieldComponent>
            <FieldComponent orientation="horizontal">
              <Button type="submit">Submit</Button>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </FieldComponent>
          </FieldGroup>
        </FieldSet>
      </form>
    </Section>
  </div>
);
