/**
 * Monarch Language Definition for ES2025 Regular Expression Syntax
 * Supports all modern JavaScript RegExp features including:
 * - Character classes, Unicode properties, and escapes
 * - Assertions (boundaries, lookahead/lookbehind)
 * - Groups (capturing, named, non-capturing, modifiers)
 * - Quantifiers (greedy and lazy)
 * - ES2025 features
 */

import type { editor, languages } from 'monaco-editor/editor.js';

export const regexpLanguage: languages.IMonarchLanguage = {
  defaultToken: 'invalid',
  tokenPostfix: '.regexp',

  escapes: /\\(?:[bBdDfnrsStvwW0\\/]|c[A-Z]|x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|u\{[0-9a-fA-F]+\})/,

  tokenizer: {
    root: [
      // Regex flags at the end (should match after /)
      [/\/[dgimsuvya]*\b/, 'keyword.flags'],

      // Regex delimiters
      [/\//, 'delimiter.regex'],

      // Anchors and boundaries
      [/\^/, 'keyword.anchor'],
      [/\$/, 'keyword.anchor'],
      [/\\b/, 'keyword.boundary'],
      [/\\B/, 'keyword.boundary'],

      // Lookahead and lookbehind assertions
      [/\(\?=/, 'keyword.assertion.lookahead'],
      [/\(\?!/, 'keyword.assertion.lookahead-negative'],
      [/\(\?<=/, 'keyword.assertion.lookbehind'],
      [/\(\?<!/, 'keyword.assertion.lookbehind-negative'],

      // Named capturing groups
      [/\(\?<[a-zA-Z_][a-zA-Z0-9_]*>/, 'keyword.group.named'],

      // Non-capturing groups and modifiers
      [/\(\?:/, 'keyword.group.non-capturing'],
      [/\(\?[ims]+:/, 'keyword.group.modifier'],
      [/\(\?:[ims]+-[ims]+:/, 'keyword.group.modifier'],

      // Capturing groups
      [/\(/, 'keyword.group.capturing'],
      [/\)/, 'keyword.group.capturing'],

      // Backreferences
      [/\\[1-9][0-9]*/, 'keyword.backreference'],
      [/\\k<[a-zA-Z_][a-zA-Z0-9_]*>/, 'keyword.backreference.named'],

      // Character classes
      [/\[/, { token: 'keyword.charclass', next: '@charclass' }],

      // Unicode property escapes
      [/\\[pP]\{[^}]+\}/, 'keyword.unicode-property'],

      // Character escapes
      [/@escapes/, 'keyword.escape'],

      // Special characters (wildcard, word chars, whitespace, etc.)
      [/\\./, 'keyword.escape'],
      [/\./, 'keyword.wildcard'],

      // Quantifiers
      [/[*+?](\?)?/, 'keyword.quantifier'],
      [/\{[0-9]+\}(\?)?/, 'keyword.quantifier'],
      [/\{[0-9]+,\}(\?)?/, 'keyword.quantifier'],
      [/\{[0-9]+,[0-9]+\}(\?)?/, 'keyword.quantifier'],

      // Disjunction (alternation)
      [/\|/, 'keyword.disjunction'],

      // Regular characters
      [/[^\\[\](){}*+?|^$.]/, 'string.regexp'],
    ],

    charclass: [
      // Character class end
      [/\]/, { token: 'keyword.charclass', next: '@pop' }],

      // Negation (only at start)
      [/\^/, 'keyword.charclass.negation'],

      // Character ranges
      [/[^\]\\]-[^\]\\]/, 'keyword.charclass.range'],

      // Escapes within character class
      [/@escapes/, 'keyword.escape'],
      [/\\./, 'keyword.escape'],

      // Unicode property escapes in char class
      [/\\[pP]\{[^}]+\}/, 'keyword.unicode-property'],

      // Regular characters in char class
      [/[^\\\]]/, 'string.charclass'],
    ],

    group1: [
      [/\)/, { token: 'regex.group.g1', next: '@pop' }],
      [/\(/, { token: 'regex.group.g2', next: '@group2' }],
      [/./, 'regex.group.content'],
    ],

    group2: [
      [/\)/, { token: 'regex.group.g2', next: '@pop' }],
      [/\(/, { token: 'regex.group.g3', next: '@group3' }],
      [/./, 'regex.group.content'],
    ],

    group3: [
      [/\)/, { token: 'regex.group.g3', next: '@pop' }],
      [/\(/, { token: 'regex.group.g4', next: '@group4' }],
      [/./, 'regex.group.content'],
    ],

    group4: [
      [/\)/, { token: 'regex.group.g4', next: '@pop' }],
      [/\(/, { token: 'regex.group.g5', next: '@group5' }],
      [/./, 'regex.group.content'],
    ],

    group5: [
      [/\)/, { token: 'regex.group.g5', next: '@pop' }],
      [/./, 'regex.group.content'],
    ],
  },
};

/**
 * Token color customization for different themes
 * Use with Monaco Editor's theme customization API
 *
 * Color Palette Philosophy:
 * - Delimiters: Bold and prominent
 * - Anchors/Boundaries: Vibrant purple/magenta for position markers
 * - Assertions: Teal/cyan family for lookahead/lookbehind
 * - Groups: Blue spectrum with variations for different group types
 * - Backreferences: Golden/amber tones
 * - Character classes: Red/coral spectrum
 * - Escapes: Green tones for special characters
 * - Quantifiers: Pink/magenta with boldness
 * - Regular text: Default foreground
 */
export const regexpTokenColors: Record<'light' | 'dark', editor.ITokenThemeRule[]> = {
  light: [
    // Delimiters and flags
    { token: 'delimiter.regex', foreground: '1a1a1a', fontStyle: 'bold' },
    { token: 'keyword.flags', foreground: '0066cc', fontStyle: 'bold' },

    // Anchors and boundaries - vibrant purple/magenta
    { token: 'keyword.anchor', foreground: 'd946ef', fontStyle: 'bold' },
    { token: 'keyword.boundary', foreground: 'a855f7', fontStyle: 'bold' },

    // Assertions - teal/cyan spectrum
    { token: 'keyword.assertion.lookahead', foreground: '0891b2', fontStyle: 'bold' },
    { token: 'keyword.assertion.lookahead-negative', foreground: 'dc2626', fontStyle: 'bold' },
    { token: 'keyword.assertion.lookbehind', foreground: '0d9488', fontStyle: 'bold' },
    { token: 'keyword.assertion.lookbehind-negative', foreground: 'f43f5e', fontStyle: 'bold' },

    // Groups - blue spectrum with variations
    { token: 'keyword.group.named', foreground: '2563eb', fontStyle: 'bold' },
    { token: 'keyword.group.non-capturing', foreground: '3b82f6' },
    { token: 'keyword.group.modifier', foreground: '6366f1', fontStyle: 'italic' },
    { token: 'keyword.group.capturing', foreground: '1d4ed8' },

    // Backreferences - golden/amber tones
    { token: 'keyword.backreference', foreground: 'd97706', fontStyle: 'bold' },
    { token: 'keyword.backreference.named', foreground: 'ea580c', fontStyle: 'bold italic' },

    // Character classes - red/coral spectrum
    { token: 'keyword.charclass', foreground: 'dc2626', fontStyle: 'bold' },
    { token: 'keyword.charclass.negation', foreground: 'ec4899', fontStyle: 'bold' },
    { token: 'keyword.charclass.range', foreground: 'f87171' },

    // Unicode and escapes - green spectrum
    { token: 'keyword.unicode-property', foreground: '059669', fontStyle: 'italic' },
    { token: 'keyword.escape', foreground: '16a34a' },

    // Special operators - magenta/pink
    { token: 'keyword.wildcard', foreground: 'c026d3', fontStyle: 'bold' },
    { token: 'keyword.quantifier', foreground: 'db2777', fontStyle: 'bold' },
    { token: 'keyword.disjunction', foreground: 'e11d48', fontStyle: 'bold' },

    // Regular text
    { token: 'string.regexp', foreground: '374151' },
    { token: 'string.charclass', foreground: 'b91c1c' },

    // Group nesting colors
    { token: 'regex.group.g1', background: 'B4FA50', foreground: '074D0B' },
    { token: 'regex.group.g2', background: '8CD400', foreground: '053C08' },
    { token: 'regex.group.g3', background: '26B809', foreground: 'FFFFFF' },
    { token: 'regex.group.g4', background: '30EA60', foreground: '125824' },
    { token: 'regex.group.g5', background: '0C8D15', foreground: 'FFFFFF' },
    { token: 'regex.group.content', foreground: '000000' },
  ],
  dark: [
    // Delimiters and flags
    { token: 'delimiter.regex', foreground: 'e5e5e5', fontStyle: 'bold' },
    { token: 'keyword.flags', foreground: '60a5fa', fontStyle: 'bold' },

    // Anchors and boundaries - vibrant purple/magenta
    { token: 'keyword.anchor', foreground: 'e879f9', fontStyle: 'bold' },
    { token: 'keyword.boundary', foreground: 'c084fc', fontStyle: 'bold' },

    // Assertions - teal/cyan spectrum
    { token: 'keyword.assertion.lookahead', foreground: '22d3ee', fontStyle: 'bold' },
    { token: 'keyword.assertion.lookahead-negative', foreground: 'f87171', fontStyle: 'bold' },
    { token: 'keyword.assertion.lookbehind', foreground: '2dd4bf', fontStyle: 'bold' },
    { token: 'keyword.assertion.lookbehind-negative', foreground: 'fb7185', fontStyle: 'bold' },

    // Groups - blue spectrum with variations
    { token: 'keyword.group.named', foreground: '60a5fa', fontStyle: 'bold' },
    { token: 'keyword.group.non-capturing', foreground: '7dd3fc' },
    { token: 'keyword.group.modifier', foreground: 'a78bfa', fontStyle: 'italic' },
    { token: 'keyword.group.capturing', foreground: '93c5fd' },

    // Backreferences - golden/amber tones
    { token: 'keyword.backreference', foreground: 'fbbf24', fontStyle: 'bold' },
    { token: 'keyword.backreference.named', foreground: 'fb923c', fontStyle: 'bold italic' },

    // Character classes - red/coral spectrum
    { token: 'keyword.charclass', foreground: 'f87171', fontStyle: 'bold' },
    { token: 'keyword.charclass.negation', foreground: 'f472b6', fontStyle: 'bold' },
    { token: 'keyword.charclass.range', foreground: 'fca5a5' },

    // Unicode and escapes - green spectrum
    { token: 'keyword.unicode-property', foreground: '34d399', fontStyle: 'italic' },
    { token: 'keyword.escape', foreground: '4ade80' },

    // Special operators - magenta/pink
    { token: 'keyword.wildcard', foreground: 'd946ef', fontStyle: 'bold' },
    { token: 'keyword.quantifier', foreground: 'ec4899', fontStyle: 'bold' },
    { token: 'keyword.disjunction', foreground: 'f43f5e', fontStyle: 'bold' },

    // Regular text
    { token: 'string.regexp', foreground: 'd1d5db' },
    { token: 'string.charclass', foreground: 'ef4444' },

    // Group nesting colors (dark mode)
    { token: 'regex.group.g1', background: '7FB539', foreground: 'E8FFCC' },
    { token: 'regex.group.g2', background: '6A9E00', foreground: 'DFFFB3' },
    { token: 'regex.group.g3', background: '1F8A07', foreground: 'CCFFBB' },
    { token: 'regex.group.g4', background: '25C44A', foreground: '003311' },
    { token: 'regex.group.g5', background: '0A6D12', foreground: 'BBFFCC' },
    { token: 'regex.group.content', foreground: 'FFFFFF' },
  ],
};

/**
 * Language configuration for bracket matching, auto-closing, etc.
 */
export const regexpLanguageConfiguration: languages.LanguageConfiguration = {
  brackets: [
    ['(', ')'],
    ['[', ']'],
    ['{', '}'],
  ],
  autoClosingPairs: [
    { open: '(', close: ')' },
    { open: '[', close: ']' },
    { open: '{', close: '}' },
  ],
  surroundingPairs: [
    { open: '(', close: ')' },
    { open: '[', close: ']' },
    { open: '{', close: '}' },
  ],
};
