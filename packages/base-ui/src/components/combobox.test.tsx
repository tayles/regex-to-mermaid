import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from './combobox.tsx';

const fruits = ['Apple', 'Banana', 'Cherry'];

function renderCombobox(
  props: {
    disabled?: boolean;
    onValueChange?: (value: string | null) => void;
  } = {},
) {
  const { disabled = false, onValueChange } = props;
  return render(
    <Combobox items={fruits} {...(onValueChange ? { onValueChange } : {})}>
      <ComboboxInput aria-label="Fruit" disabled={disabled} placeholder="Select a fruit" />
      <ComboboxContent>
        <ComboboxEmpty>No fruit found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>,
  );
}

describe('Combobox', () => {
  it('renders a closed combobox input with a trigger', () => {
    renderCombobox();
    const input = screen.getByRole('combobox', { name: 'Fruit' });
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(input).toHaveAttribute('data-slot', 'input-group-control');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('opens the list and shows all options when typing starts', async () => {
    renderCombobox();
    const input = screen.getByRole('combobox', { name: 'Fruit' });
    await userEvent.click(input);
    await userEvent.keyboard('{ArrowDown}');
    expect(await screen.findByRole('listbox')).toBeInTheDocument();
    expect(screen.getAllByRole('option')).toHaveLength(3);
    expect(input).toHaveAttribute('aria-expanded', 'true');
  });

  it('filters options as the user types', async () => {
    renderCombobox();
    await userEvent.type(screen.getByRole('combobox', { name: 'Fruit' }), 'ban');
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1));
    expect(screen.getByRole('option', { name: 'Banana' })).toBeInTheDocument();
  });

  it('shows the empty state when nothing matches', async () => {
    renderCombobox();
    await userEvent.type(screen.getByRole('combobox', { name: 'Fruit' }), 'zzz');
    expect(await screen.findByText('No fruit found.')).toBeInTheDocument();
    expect(screen.queryByRole('option')).not.toBeInTheDocument();
  });

  it('selects an option on click and reports the value', async () => {
    const onValueChange = vi.fn<(value: string | null) => void>();
    renderCombobox({ onValueChange });
    const input = screen.getByRole('combobox', { name: 'Fruit' });
    await userEvent.type(input, 'che');
    await userEvent.click(await screen.findByRole('option', { name: 'Cherry' }));
    expect(onValueChange).toHaveBeenCalledWith('Cherry', expect.anything());
    expect(input).toHaveValue('Cherry');
    await waitFor(() => expect(input).toHaveAttribute('aria-expanded', 'false'));
  });

  it('cannot be interacted with when disabled', async () => {
    renderCombobox({ disabled: true });
    const input = screen.getByRole('combobox', { name: 'Fruit' });
    expect(input).toBeDisabled();
    await userEvent.type(input, 'app');
    expect(input).toHaveValue('');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
