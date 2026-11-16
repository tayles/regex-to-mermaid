import { vi } from 'vitest';

/**
 * jsdom cannot run Monaco or Mermaid (workers, layout, canvas). Route tests swap them
 * for lightweight stand-ins via `vi.mock` (see routes.test.tsx).
 */
export const mermaidRender = vi.fn<(id: string, code: string) => Promise<{ svg: string }>>(
  (_id, code) => Promise.resolve({ svg: `<svg data-code="${encodeURIComponent(code)}"></svg>` }),
);

export const mermaidMock = {
  default: { initialize: vi.fn<() => void>(), render: mermaidRender },
};

export const monacoMock = {
  monaco: { editor: { colorizeElement: vi.fn<() => Promise<void>>(() => Promise.resolve()) } },
};

export function MonacoEditorStub(props: {
  value: string;
  onChange?: ((value: string) => void) | undefined;
  ariaLabel?: string;
  readOnly?: boolean;
}) {
  return (
    <textarea
      aria-label={props.ariaLabel}
      value={props.value}
      readOnly={props.readOnly}
      onChange={(event) => props.onChange?.(event.target.value)}
    />
  );
}
