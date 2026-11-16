/** ECMAScript RegExp flags, in the order they are displayed and serialised. */
export const REGEX_FLAGS = ['g', 'i', 'm', 's', 'u', 'v', 'y', 'd'] as const;
export type RegexFlag = (typeof REGEX_FLAGS)[number];
export type RegexFlags = Record<RegexFlag, boolean>;

export const DEFAULT_FLAGS: Readonly<RegexFlags> = {
  g: false,
  i: false,
  m: false,
  s: false,
  u: false,
  v: false,
  y: false,
  d: false,
};

export const FLAG_LABELS: Readonly<Record<RegexFlag, { label: string; description: string }>> = {
  g: { label: 'g - Global', description: 'Match all occurrences' },
  i: { label: 'i - Case Insensitive', description: 'Ignore case' },
  m: { label: 'm - Multiline', description: '^ and $ match line boundaries' },
  s: { label: 's - DotAll', description: '. matches newlines' },
  u: { label: 'u - Unicode', description: 'Enable unicode features' },
  v: { label: 'v - UnicodeSets', description: 'Enable unicode sets' },
  y: { label: 'y - Sticky', description: 'Match from lastIndex' },
  d: { label: 'd - HasIndices', description: 'Generate indices array' },
};

export function isRegexFlag(value: string): value is RegexFlag {
  return (REGEX_FLAGS as readonly string[]).includes(value);
}

/** Active flags as a RegExp flags string, e.g. `gi`. */
export function flagsToString(flags: Readonly<RegexFlags>): string {
  return REGEX_FLAGS.filter((flag) => flags[flag]).join('');
}

export function flagsEqual(a: Readonly<RegexFlags>, b: Readonly<RegexFlags>): boolean {
  return REGEX_FLAGS.every((flag) => a[flag] === b[flag]);
}

/** Normalises untrusted input (localStorage, share links) into a complete flags object. */
export function toRegexFlags(value: unknown): RegexFlags {
  const flags: RegexFlags = { ...DEFAULT_FLAGS };
  if (typeof value === 'object' && value !== null) {
    for (const flag of REGEX_FLAGS) {
      flags[flag] = (value as Partial<Record<string, unknown>>)[flag] === true;
    }
  }
  return flags;
}
