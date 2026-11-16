import type * as Monaco from 'monaco-editor/editor.js';

/** Shows a greyed-out hint in an empty Monaco editor (Monaco has no native placeholder). */
export class MonacoPlaceholderWidget implements Monaco.editor.IContentWidget {
  static readonly ID = 'editor.widget.placeholderHint';

  readonly #placeholder: string;
  readonly #editor: Monaco.editor.IStandaloneCodeEditor;
  readonly #monaco: typeof Monaco;
  readonly #subscription: Monaco.IDisposable;
  #domNode: HTMLDivElement | null = null;

  constructor(
    placeholder: string,
    editor: Monaco.editor.IStandaloneCodeEditor,
    monaco: typeof Monaco,
  ) {
    this.#placeholder = placeholder;
    this.#editor = editor;
    this.#monaco = monaco;
    this.#subscription = editor.onDidChangeModelContent(() => this.#update());
    this.#update();
  }

  #update(): void {
    if (this.#editor.getValue() === '') {
      this.#editor.addContentWidget(this);
    } else {
      this.#editor.removeContentWidget(this);
    }
  }

  getId(): string {
    return MonacoPlaceholderWidget.ID;
  }

  getDomNode(): HTMLElement {
    if (!this.#domNode) {
      const node = document.createElement('div');
      node.style.width = 'max-content';
      node.textContent = this.#placeholder;
      node.style.fontStyle = 'italic';
      node.style.opacity = '0.5';
      node.style.pointerEvents = 'none';
      node.style.color = '#6b7280';
      this.#editor.applyFontInfo(node);
      this.#domNode = node;
    }
    return this.#domNode;
  }

  getPosition(): Monaco.editor.IContentWidgetPosition {
    return {
      position: { lineNumber: 1, column: 1 },
      preference: [this.#monaco.editor.ContentWidgetPositionPreference.EXACT],
    };
  }

  dispose(): void {
    this.#subscription.dispose();
    this.#editor.removeContentWidget(this);
  }
}
