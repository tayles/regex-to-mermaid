/**
 * Bundled Monaco (no CDN): configures the editor worker, points `@monaco-editor/react`
 * at this instance and registers the custom languages. Always import this module
 * dynamically so Monaco stays out of the initial bundle.
 */
import { loader } from '@monaco-editor/react';
// Vite's `?worker` suffix yields a Worker constructor as the default export.
// oxlint-disable-next-line import/default
import EditorWorker from 'monaco-editor/editor/editor.worker.js?worker';

import * as monaco from './monaco-editor-core.ts';
import { registerMonacoLanguages } from './monaco-languages/monaco-utils.ts';

self.MonacoEnvironment = {
  getWorker: () => new EditorWorker(),
};

loader.config({ monaco: monaco });
registerMonacoLanguages(monaco);

export { monaco };
