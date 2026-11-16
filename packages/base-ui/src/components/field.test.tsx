import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Checkbox } from './checkbox.tsx';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from './field.tsx';
import { Input } from './input.tsx';

describe('Field', () => {
  it('wires the label and description to the input', async () => {
    render(
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input aria-describedby="email-description" id="email" />
        <FieldDescription id="email-description">We never share your email.</FieldDescription>
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAccessibleDescription('We never share your email.');
    expect(screen.getByText('Email')).toHaveAttribute('data-slot', 'field-label');
    await userEvent.click(screen.getByText('Email'));
    expect(input).toHaveFocus();
  });

  it('renders as a group with orientation and slot attributes', () => {
    render(
      <Field aria-label="Terms" orientation="horizontal">
        <Checkbox aria-label="Accept" />
      </Field>,
    );
    const field = screen.getByRole('group', { name: 'Terms' });
    expect(field).toHaveAttribute('data-slot', 'field');
    expect(field).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('defaults to vertical orientation and reflects invalid state', () => {
    render(
      <Field aria-label="Name" data-invalid="true">
        <Input aria-invalid aria-label="Name input" />
      </Field>,
    );
    const field = screen.getByRole('group', { name: 'Name' });
    expect(field).toHaveAttribute('data-orientation', 'vertical');
    expect(field).toHaveClass('data-[invalid=true]:text-destructive');
    expect(screen.getByRole('textbox', { name: 'Name input' })).toBeInvalid();
  });

  describe('FieldError', () => {
    it('renders nothing without children or errors', () => {
      const { container } = render(<FieldError />);
      expect(container).toBeEmptyDOMElement();
      render(<FieldError errors={[]} />);
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('renders a single error message as an alert', () => {
      render(<FieldError errors={[{ message: 'Required' }, { message: 'Required' }]} />);
      const alert = screen.getByRole('alert');
      expect(alert).toHaveTextContent('Required');
      expect(alert).toHaveAttribute('data-slot', 'field-error');
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('renders multiple unique errors as a list', () => {
      render(
        <FieldError errors={[{ message: 'Too short' }, { message: 'Must contain a digit' }]} />,
      );
      const items = screen.getAllByRole('listitem');
      expect(items).toHaveLength(2);
      expect(items[0]).toHaveTextContent('Too short');
      expect(items[1]).toHaveTextContent('Must contain a digit');
    });

    it('prefers children over errors', () => {
      render(<FieldError errors={[{ message: 'Ignored' }]}>Custom error</FieldError>);
      expect(screen.getByRole('alert')).toHaveTextContent('Custom error');
    });
  });

  it('composes a fieldset with legend, group, content and separator', () => {
    render(
      <FieldSet>
        <FieldLegend variant="label">Notifications</FieldLegend>
        <FieldGroup data-testid="group">
          <Field orientation="horizontal">
            <Checkbox id="email-notify" />
            <FieldContent>
              <FieldLabel htmlFor="email-notify">Email</FieldLabel>
            </FieldContent>
          </Field>
          <FieldSeparator>Or</FieldSeparator>
        </FieldGroup>
      </FieldSet>,
    );
    const fieldset = screen.getByRole('group', { name: 'Notifications' });
    expect(fieldset.tagName).toBe('FIELDSET');
    expect(screen.getByText('Notifications')).toHaveAttribute('data-variant', 'label');
    expect(screen.getByTestId('group')).toHaveAttribute('data-slot', 'field-group');
    expect(screen.getByRole('checkbox', { name: 'Email' })).toBeInTheDocument();
    expect(screen.getByText('Or')).toHaveAttribute('data-slot', 'field-separator-content');
  });
});
