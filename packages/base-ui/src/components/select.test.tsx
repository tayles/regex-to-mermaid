import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './select.tsx';

const fruits = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Blueberry', value: 'blueberry' },
];

function FruitSelect({
  onValueChange,
  disabled = false,
  defaultValue = null,
}: {
  onValueChange?: (value: string | null) => void;
  disabled?: boolean;
  defaultValue?: string | null;
}) {
  return (
    <Select
      items={fruits}
      defaultValue={defaultValue}
      disabled={disabled}
      onValueChange={(value) => onValueChange?.(value)}
    >
      <SelectTrigger aria-label="Fruit">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          {fruits.map((fruit) => (
            <SelectItem key={fruit.value} value={fruit.value}>
              {fruit.label}
            </SelectItem>
          ))}
        </SelectGroup>
        <SelectSeparator />
        <SelectItem value="grape" disabled>
          Grape
        </SelectItem>
      </SelectContent>
    </Select>
  );
}

describe('Select', () => {
  it('renders a closed combobox trigger with a placeholder', () => {
    render(<FruitSelect />);
    const trigger = screen.getByRole('combobox', { name: 'Fruit' });
    expect(trigger).toHaveAttribute('data-slot', 'select-trigger');
    expect(trigger).toHaveAttribute('data-size', 'default');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveTextContent('Select a fruit');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('opens the popup in a portal when the trigger is clicked', async () => {
    const { container } = render(<FruitSelect />);
    await userEvent.click(screen.getByRole('combobox', { name: 'Fruit' }));
    const listbox = await screen.findByRole('listbox');
    expect(container).not.toContainElement(listbox);
    expect(screen.getByRole('option', { name: 'Apple' })).toHaveAttribute(
      'data-slot',
      'select-item',
    );
    expect(screen.getByText('Fruits')).toHaveAttribute('data-slot', 'select-label');
    expect(screen.getByRole('group', { name: 'Fruits' })).toBeInTheDocument();
  });

  it('selects an option and shows its label in the trigger', async () => {
    const onValueChange = vi.fn<(value: string | null) => void>();
    render(<FruitSelect onValueChange={onValueChange} />);
    const trigger = screen.getByRole('combobox', { name: 'Fruit' });
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole('option', { name: 'Banana' }));
    expect(onValueChange).toHaveBeenCalledWith('banana');
    expect(trigger).toHaveTextContent('Banana');
  });

  it('marks the selected item when reopened', async () => {
    render(<FruitSelect defaultValue="blueberry" />);
    const trigger = screen.getByRole('combobox', { name: 'Fruit' });
    expect(trigger).toHaveTextContent('Blueberry');
    await userEvent.click(trigger);
    expect(await screen.findByRole('option', { name: 'Blueberry' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  it('does not select a disabled item', async () => {
    const onValueChange = vi.fn<(value: string | null) => void>();
    render(<FruitSelect onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole('combobox', { name: 'Fruit' }));
    const grape = await screen.findByRole('option', { name: 'Grape' });
    expect(grape).toHaveAttribute('data-disabled');
    await userEvent.click(grape);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('does not open when disabled', async () => {
    render(<FruitSelect disabled />);
    const trigger = screen.getByRole('combobox', { name: 'Fruit' });
    expect(trigger).toHaveAttribute('data-disabled');
    await userEvent.click(trigger);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
