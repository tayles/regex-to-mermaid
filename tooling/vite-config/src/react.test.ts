import { describe, expect, it } from 'vitest';

import { reactPreset } from './react.ts';

describe('reactPreset', () => {
  it('includes react, compiler and tailwind by default', () => {
    const plugins = reactPreset({ analyze: false });
    expect(plugins.length).toBe(3);
  });

  it('can opt out of the compiler and tailwind', () => {
    const plugins = reactPreset({ compiler: false, tailwind: false, analyze: false });
    expect(plugins.length).toBe(1);
  });

  it('adds the analyzer on request', () => {
    const withAnalyzer = reactPreset({ analyze: true });
    const without = reactPreset({ analyze: false });
    expect(withAnalyzer.length).toBe(without.length + 1);
  });
});
