import { Field, FieldLabel } from '@regex-to-mermaid/base-ui/components/field';
import { ToggleGroup, ToggleGroupItem } from '@regex-to-mermaid/base-ui/components/toggle-group';
import type { Direction } from '@regex-to-mermaid/core/types';
import { ArrowDownIcon, ArrowRightIcon } from 'lucide-react';

import { isDirection } from '../lib/share-url.ts';

interface DirectionSelectorProps {
  value: Direction;
  onChange: (value: Direction) => void;
  disabled?: boolean;
}

export function DirectionSelector({ value, onChange, disabled = false }: DirectionSelectorProps) {
  return (
    <Field>
      <FieldLabel>Direction</FieldLabel>
      <ToggleGroup
        aria-label="Direction"
        variant="outline"
        size="lg"
        value={[value]}
        disabled={disabled}
        onValueChange={(next: unknown[]) => {
          const [selected] = next;
          if (typeof selected === 'string' && isDirection(selected)) {
            onChange(selected);
          }
        }}
        className="justify-start"
      >
        <ToggleGroupItem value="LR" aria-label="Horizontal (Left to Right)">
          <ArrowRightIcon />
          Horizontal
        </ToggleGroupItem>
        <ToggleGroupItem value="TD" aria-label="Vertical (Top to Down)">
          <ArrowDownIcon />
          Vertical
        </ToggleGroupItem>
      </ToggleGroup>
    </Field>
  );
}
