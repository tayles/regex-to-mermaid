import { describe, expect, it } from 'vitest';

import { parseRegexInput } from './parse-regex.ts';

describe('parseRegexInput', () => {
  it('splits /pattern/flags', () => {
    expect(parseRegexInput('/hello/gi')).toEqual({ pattern: 'hello', flags: { g: true, i: true } });
  });

  it('keeps bare patterns and trims whitespace', () => {
    expect(parseRegexInput('  hello ')).toEqual({ pattern: 'hello', flags: {} });
  });

  it('handles empty flags and slashes inside the pattern', () => {
    expect(parseRegexInput('/a\\/b/')).toEqual({ pattern: 'a\\/b', flags: {} });
  });

  it('treats unknown flags as part of a bare pattern', () => {
    expect(parseRegexInput('/abc/xyz')).toEqual({ pattern: '/abc/xyz', flags: {} });
  });
});
