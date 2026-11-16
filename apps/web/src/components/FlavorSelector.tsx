import { Field, FieldLabel } from '@regex-to-mermaid/base-ui/components/field';
import { ToggleGroup, ToggleGroupItem } from '@regex-to-mermaid/base-ui/components/toggle-group';
import { FLAVORS, type Flavor } from '@regex-to-mermaid/core/types';

import { isFlavor } from '../lib/share-url.ts';

const FLAVOR_LABELS: Record<Flavor, string> = {
  auto: 'Auto',
  regexp: 'JS',
};

interface FlavorSelectorProps {
  value: Flavor;
  onChange: (value: Flavor) => void;
  disabled?: boolean;
}

export function FlavorSelector({ value, onChange, disabled = false }: FlavorSelectorProps) {
  return (
    <Field>
      <FieldLabel>Flavor</FieldLabel>
      <ToggleGroup
        aria-label="Flavor"
        variant="outline"
        size="lg"
        value={[value]}
        disabled={disabled}
        onValueChange={(next: unknown[]) => {
          const [selected] = next;
          if (typeof selected === 'string' && isFlavor(selected)) {
            onChange(selected);
          }
        }}
        className="justify-start"
      >
        {[...FLAVORS].toReversed().map((flavor) => (
          <ToggleGroupItem key={flavor} value={flavor}>
            {FLAVOR_LABELS[flavor]}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Field>
  );
}
