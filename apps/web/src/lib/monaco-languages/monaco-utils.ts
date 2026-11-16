import type * as Monaco from 'monaco-editor/editor.js';

import {
  mermaidLanguage,
  mermaidLanguageConfiguration,
  mermaidTokenColors,
} from './mermaid.monarch.ts';
import {
  regexpLanguage,
  regexpLanguageConfiguration,
  regexpTokenColors,
} from './regexp.monarch.ts';

export const MONACO_THEMES = { light: 'custom-theme-light', dark: 'custom-theme-dark' } as const;

let registered = false;

/** Registers the `regexp` + `mermaid` languages and the light/dark themes (once per page). */
export function registerMonacoLanguages(monaco: typeof Monaco): void {
  if (registered) {
    return;
  }
  registered = true;

  monaco.editor.defineTheme(MONACO_THEMES.dark, {
    base: 'vs-dark',
    inherit: true,
    rules: [...mermaidTokenColors.dark, ...regexpTokenColors.dark],
    colors: {
      'editor.background': '#0E1121',
    },
  });
  monaco.editor.defineTheme(MONACO_THEMES.light, {
    base: 'vs',
    inherit: true,
    rules: [...mermaidTokenColors.light, ...regexpTokenColors.light],
    colors: {},
  });

  monaco.languages.register({ id: 'regexp' });
  monaco.languages.setLanguageConfiguration('regexp', regexpLanguageConfiguration);
  monaco.languages.setMonarchTokensProvider('regexp', regexpLanguage);

  monaco.languages.register({ id: 'mermaid' });
  monaco.languages.setLanguageConfiguration('mermaid', mermaidLanguageConfiguration);
  monaco.languages.setMonarchTokensProvider('mermaid', mermaidLanguage);
}
