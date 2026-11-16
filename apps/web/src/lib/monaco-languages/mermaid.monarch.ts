/**
 * Mermaid Language Definition for Monaco Editor
 *
 * @see https://github.com/mermaid-js/mermaid-live-editor/blob/develop/src/lib/util/monacoExtra.ts
 */

import type { editor, languages } from 'monaco-editor/editor.js';

const commentRegex = /(?<!["'])%%(?![^"']*["']\)).*$/;

/**
 * Mermaid Flowchart Monarch Language Definition
 * Based on https://github.com/mermaid-js/mermaid-live-editor
 */
export const mermaidLanguage: languages.IMonarchLanguage = {
  defaultToken: 'invalid',
  tokenPostfix: '.mermaid',

  // Keywords for flowcharts
  flowchartBlockKeywords: ['subgraph', 'end'],
  flowchartKeywords: [
    'TB',
    'TD',
    'BT',
    'RL',
    'LR',
    'click',
    'call',
    'href',
    '_self',
    '_blank',
    '_parent',
    '_top',
    'linkStyle',
    'style',
    'classDef',
    'class',
    'direction',
    'interpolate',
    'title',
    'accDescription',
  ],
  flowchartTypeKeywords: ['flowchart', 'flowchart-v2', 'graph'],

  tokenizer: {
    root: [
      // Detect flowchart start
      [/^\s*(flowchart|flowchart-v2|graph)/m, 'typeKeyword', 'flowchart'],
      [commentRegex, 'comment'],
    ],

    configDirective: [[/%%$/, { next: '@pop', nextEmbedded: '@pop', token: 'string' }]],

    flowchart: [
      // Config directive
      [
        /^\s*%%(?={)/,
        {
          next: '@configDirective',
          nextEmbedded: 'javascript',
          token: 'string',
        },
      ],

      // Arrows and connections
      [/[ox]?(--+|==+)[ox]/, 'transition'],
      [/(--+|==+)([^-=]+?)(--+>|==+>)/, ['transition', 'string', 'transition']],
      [/(--+)([^-]+?)(--+|--+>)/, ['transition', 'string', 'transition']],
      [/(==+)([^=]+?)(={3,}|={2,}>)/, ['transition', 'string', 'transition']],
      [/<?(--+|==+)>|===+|---+/, 'transition'],
      [/:::/, 'transition'],

      // Variables and keywords
      [
        /[A-Za-z][\w$]*/,
        {
          cases: {
            '@default': 'variable',
            '@flowchartBlockKeywords': 'typeKeyword',
            '@flowchartKeywords': 'keyword',
          },
        },
      ],

      // Delimiters
      [/[&;]/, 'delimiter.bracket'],

      // Strings
      [/".*?"/, 'string'],

      // Comments
      [commentRegex, 'comment'],
    ],
  },
};

/**
 * Token color customization for different themes
 */
export const mermaidTokenColors: Record<'light' | 'dark', editor.ITokenThemeRule[]> = {
  light: [
    { token: 'typeKeyword', foreground: '0000FF', fontStyle: 'bold' },
    { token: 'keyword', foreground: '0000FF' },
    { token: 'variable', foreground: '001080' },
    { token: 'string', foreground: 'A31515' },
    { token: 'transition', foreground: '098658' },
    { token: 'comment', foreground: '008000' },
    { token: 'delimiter.bracket', foreground: '000000' },
  ],
  dark: [
    { token: 'typeKeyword', foreground: '569CD6', fontStyle: 'bold' },
    { token: 'keyword', foreground: '569CD6' },
    { token: 'variable', foreground: '9CDCFE' },
    { token: 'string', foreground: 'CE9178' },
    { token: 'transition', foreground: '4EC9B0' },
    { token: 'comment', foreground: '6A9955' },
    { token: 'delimiter.bracket', foreground: 'D4D4D4' },
  ],
};

/**
 * Language configuration for bracket matching, auto-closing, etc.
 */
export const mermaidLanguageConfiguration: languages.LanguageConfiguration = {
  autoClosingPairs: [
    { close: ')', open: '(' },
    { close: '}', open: '{' },
    { close: ']', open: '[' },
    { close: '"', open: '"' },
  ],
  brackets: [
    ['(', ')'],
    ['{', '}'],
    ['[', ']'],
  ],
  comments: {
    lineComment: '%%',
  },
  surroundingPairs: [
    { close: ')', open: '(' },
    { close: '}', open: '{' },
    { close: ']', open: '[' },
    { close: '"', open: '"' },
  ],
};
