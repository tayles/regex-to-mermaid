import { describe, expect, it } from 'vitest';

import { EMPTY_DIAGRAM, errorDiagram } from './LiveRegexEditor.tsx';

describe('placeholder diagrams', () => {
  it('escapes quotes so error text cannot break the Mermaid label', () => {
    expect(errorDiagram('bad "quote"')).toContain('B["bad #quot;quote#quot;"]');
  });

  it('prompts for input when empty', () => {
    expect(EMPTY_DIAGRAM).toContain('Enter a regex above to get started!');
  });
});
