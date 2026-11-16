import { describe, expect, it } from 'vitest';

import { DEFAULT_FLAGS } from './regex-flags.ts';
import {
  decodeRegexWithFlags,
  encodeRegexWithFlags,
  type EditorSnapshot,
  fromVisParams,
  mermaidLiveUrl,
  toVisParams,
} from './share-url.ts';

const snapshot: EditorSnapshot = {
  regexInput: '^(?<year>\\d{4})-(?<month>\\d{2})$',
  flavor: 'regexp',
  theme: 'dark',
  direction: 'TD',
  flags: { ...DEFAULT_FLAGS, u: true },
};

describe('share links', () => {
  it('round-trips the editor state through URL params', () => {
    const params = toVisParams(snapshot);
    expect(params.regex).toMatch(/^[\w-]+$/u);
    expect(fromVisParams(params)).toEqual(snapshot);
  });

  it('encodes pattern and flags as URL-safe base64', () => {
    const encoded = encodeRegexWithFlags('a/b+c', DEFAULT_FLAGS);
    expect(encoded).not.toMatch(/[+/=]/u);
    expect(decodeRegexWithFlags(encoded)).toEqual({ pattern: 'a/b+c', flags: DEFAULT_FLAGS });
  });

  it('rejects malformed links', () => {
    expect(decodeRegexWithFlags('not-a-real-link')).toBeNull();
    expect(fromVisParams({ ...toVisParams(snapshot), theme: 'neon' })).toBeNull();
    expect(fromVisParams({ ...toVisParams(snapshot), flavor: 'pcre' })).toBeNull();
    expect(fromVisParams({ ...toVisParams(snapshot), direction: 'RL' })).toBeNull();
  });

  it('builds mermaid.live editor links', () => {
    expect(mermaidLiveUrl('graph LR\n  A --> B')).toMatch(
      /^https:\/\/mermaid\.live\/edit#pako:[\w-]+$/u,
    );
  });
});
