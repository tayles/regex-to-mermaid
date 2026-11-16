import { describe, expect, it } from 'vitest';

import { isEditorNavigation, markEditorNavigation, visKey } from './editor-navigation.ts';

const params = { flavor: 'auto', theme: 'default', direction: 'LR', regex: 'abc' };

describe('editor navigation tracking', () => {
  it('remembers URLs the editor produced', () => {
    expect(isEditorNavigation(params)).toBe(false);
    markEditorNavigation(params);
    expect(isEditorNavigation(params)).toBe(true);
    expect(isEditorNavigation({ ...params, theme: 'dark' })).toBe(false);
  });

  it('forgets the oldest entries beyond its cap', () => {
    const first = { ...params, regex: 'first' };
    markEditorNavigation(first);
    for (let i = 0; i < 500; i += 1) {
      markEditorNavigation({ ...params, regex: `r${i}` });
    }
    expect(isEditorNavigation(first)).toBe(false);
    expect(isEditorNavigation({ ...params, regex: 'r499' })).toBe(true);
  });

  it('keys on every param', () => {
    expect(visKey(params)).toBe('auto/default/LR/abc');
  });
});
