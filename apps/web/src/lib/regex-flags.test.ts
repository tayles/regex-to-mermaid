import { describe, expect, it } from 'vitest';

import {
  DEFAULT_FLAGS,
  flagsEqual,
  flagsToString,
  isRegexFlag,
  toRegexFlags,
} from './regex-flags.ts';

describe('regex flags', () => {
  it('serialises active flags in canonical order', () => {
    expect(flagsToString({ ...DEFAULT_FLAGS, y: true, g: true })).toBe('gy');
    expect(flagsToString(DEFAULT_FLAGS)).toBe('');
  });

  it('validates flag characters', () => {
    expect(isRegexFlag('v')).toBe(true);
    expect(isRegexFlag('x')).toBe(false);
  });

  it('normalises untrusted values', () => {
    expect(toRegexFlags({ g: true, i: 'yes', z: true })).toEqual({ ...DEFAULT_FLAGS, g: true });
    expect(toRegexFlags(null)).toEqual(DEFAULT_FLAGS);
  });

  it('compares flag sets', () => {
    expect(flagsEqual(DEFAULT_FLAGS, { ...DEFAULT_FLAGS })).toBe(true);
    expect(flagsEqual(DEFAULT_FLAGS, { ...DEFAULT_FLAGS, m: true })).toBe(false);
  });
});
