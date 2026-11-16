import { ToggleGroup, ToggleGroupItem } from '@regex-to-mermaid/base-ui/components/toggle-group';
import { MonitorIcon, MoonIcon, SunIcon } from 'lucide-react';

import { type ThemeStore, themeStore } from './theme-store.ts';
import { type ThemePreference, THEME_PREFERENCES } from './theme.ts';
import { useApplyTheme, useTheme } from './use-theme.ts';

const LABELS: Record<ThemePreference, string> = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
};

const ICONS: Record<ThemePreference, typeof SunIcon> = {
  light: SunIcon,
  dark: MoonIcon,
  system: MonitorIcon,
};

export interface ThemeToggleProps {
  store?: ThemeStore;
  size?: 'sm' | 'default' | 'lg';
  className?: string;
  /** Also keep `<html data-theme>` in sync (for islands without an app-level `useApplyTheme`). */
  applyToDocument?: boolean;
}

/** Three-way light / dark / system switch. */
export function ThemeToggle({
  store = themeStore,
  size = 'sm',
  className,
  applyToDocument = false,
}: ThemeToggleProps) {
  const { preference, setPreference } = useTheme(store);
  useApplyTheme(store, applyToDocument);
  return (
    <ToggleGroup
      aria-label="Theme"
      value={[preference]}
      onValueChange={(value) => {
        const next = value[0];
        if (next === 'light' || next === 'dark' || next === 'system') {
          setPreference(next);
        }
      }}
      size={size}
      variant="outline"
      className={className}
    >
      {THEME_PREFERENCES.map((option) => {
        const Icon = ICONS[option];
        return (
          <ToggleGroupItem
            key={option}
            value={option}
            aria-label={LABELS[option]}
            title={LABELS[option]}
          >
            <Icon aria-hidden="true" />
          </ToggleGroupItem>
        );
      })}
    </ToggleGroup>
  );
}
