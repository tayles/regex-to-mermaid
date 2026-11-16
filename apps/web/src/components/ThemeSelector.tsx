import { Field, FieldLabel } from '@regex-to-mermaid/base-ui/components/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@regex-to-mermaid/base-ui/components/select';
import { THEMES, type Theme } from '@regex-to-mermaid/core/types';

import { isTheme } from '../lib/share-url.ts';

const THEME_LABELS: Record<Theme, string> = {
  default: 'Default',
  neutral: 'Neutral',
  dark: 'Dark',
  forest: 'Forest',
  none: 'None',
};

const THEME_COLORS: Record<Theme, string> = {
  default: '#F9CB9C',
  neutral: '#E8E8E8',
  dark: '#3D3D3D',
  forest: '#C6E1A5',
  none: '#ECECFF',
};

const ITEMS = THEMES.map((theme) => ({ value: theme, label: THEME_LABELS[theme] }));

function Swatch({ theme }: { theme: Theme }) {
  return (
    <span
      aria-hidden="true"
      className="size-3 shrink-0 rounded-full border border-border/20"
      style={{ backgroundColor: THEME_COLORS[theme] }}
    />
  );
}

interface ThemeSelectorProps {
  value: Theme;
  onChange: (value: Theme) => void;
  disabled?: boolean;
}

export function ThemeSelector({ value, onChange, disabled = false }: ThemeSelectorProps) {
  return (
    <Field>
      <FieldLabel>Theme</FieldLabel>
      <Select
        items={ITEMS}
        value={value}
        disabled={disabled}
        onValueChange={(next: unknown) => {
          if (typeof next === 'string' && isTheme(next)) {
            onChange(next);
          }
        }}
      >
        <SelectTrigger className="min-h-12 min-w-30" aria-label="Diagram theme">
          <SelectValue>
            {(selected: unknown) =>
              typeof selected === 'string' && isTheme(selected) ? (
                <span className="flex items-center gap-2 select-none">
                  <Swatch theme={selected} />
                  {THEME_LABELS[selected]}
                </span>
              ) : (
                'Select theme'
              )
            }
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {THEMES.map((theme) => (
            <SelectItem
              key={theme}
              value={theme}
              // Hovering previews the theme, as on the original site.
              onMouseEnter={() => requestAnimationFrame(() => onChange(theme))}
            >
              <span className="flex items-center gap-2">
                <Swatch theme={theme} />
                {THEME_LABELS[theme]}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
