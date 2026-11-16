import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { findExample } from './lib/example-patterns.ts';
import { DEFAULT_FLAGS } from './lib/regex-flags.ts';
import { toVisParams } from './lib/share-url.ts';
import { DEFAULT_SNAPSHOT, useEditorStore } from './store/editor-store.ts';
import { renderApp } from './test/render-app.tsx';

vi.mock('mermaid', async () => (await import('./test/mocks.tsx')).mermaidMock);
vi.mock('./lib/monaco.ts', async () => (await import('./test/mocks.tsx')).monacoMock);
vi.mock('./components/MonacoEditor.tsx', async () => ({
  MonacoEditor: (await import('./test/mocks.tsx')).MonacoEditorStub,
}));

const mermaidCode = (): string =>
  screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Mermaid code' }).value;

/**
 * Types without a pointer click: in jsdom every element has a zero-size rect, so
 * react-resizable-panels' document-level hit testing claims each pointerdown.
 */
async function replaceText(input: HTMLElement, text: string): Promise<void> {
  await userEvent.clear(input);
  input.focus();
  await userEvent.keyboard(text);
}

describe('routes', () => {
  beforeEach(() => {
    localStorage.clear();
    useEditorStore.getState().hydrate({ ...DEFAULT_SNAPSHOT });
  });

  it('renders the editor on the home page and turns edits into a share link', async () => {
    const { router } = renderApp('/');
    const input = await screen.findByRole('textbox', { name: 'Regular expression' });
    expect(input).toHaveValue(DEFAULT_SNAPSHOT.regexInput);
    expect(mermaidCode()).toContain('graph LR');

    await replaceText(input, 'foo|bar');

    await waitFor(() =>
      expect(router.state.location.pathname).toMatch(/^\/vis\/auto\/default\/LR\//u),
    );
    expect(useEditorStore.getState().regexInput).toBe('foo|bar');
  });

  it('shows an error diagram for an invalid pattern', async () => {
    renderApp('/');
    const input = await screen.findByRole('textbox', { name: 'Regular expression' });
    await replaceText(input, '(unclosed');
    expect(mermaidCode()).toContain('Error converting regex');
  });

  it('opens an example without changing its URL', async () => {
    const example = findExample('date-iso');
    const { router } = renderApp('/examples/date-iso/');
    const input = await screen.findByRole('textbox', { name: 'Regular expression' });
    expect(input).toHaveValue(example?.pattern.slice(1, -1));
    expect(router.state.location.pathname).toBe('/examples/date-iso/');
  });

  it('restores the editor from a share link', async () => {
    const params = toVisParams({
      regexInput: 'a+b',
      flavor: 'regexp',
      theme: 'forest',
      direction: 'TD',
      flags: { ...DEFAULT_FLAGS, i: true },
    });
    renderApp(`/vis/${params.flavor}/${params.theme}/${params.direction}/${params.regex}/`);
    expect(await screen.findByRole('textbox', { name: 'Regular expression' })).toHaveValue('a+b');
    expect(mermaidCode()).toContain('graph TD');
    expect(useEditorStore.getState()).toMatchObject({ flavor: 'regexp', theme: 'forest' });
    expect(useEditorStore.getState().flags.i).toBe(true);
  });

  it('lists every example category', async () => {
    renderApp('/examples/');
    expect(await screen.findByRole('heading', { level: 1, name: 'Regex Examples' })).toBeVisible();
    expect(screen.getByRole('heading', { level: 2, name: 'Basic Patterns' })).toBeVisible();
    expect(
      screen.getByRole('link', { name: /Simple email validation/u }).getAttribute('href'),
    ).toBe('/examples/email-simple/');
  });

  it.each([
    ['/about/', 'About Regex to Mermaid'],
    ['/cli-usage/', 'CLI Tool'],
    ['/typescript-library/', 'TypeScript Library'],
  ])('renders %s', async (path, heading) => {
    renderApp(path);
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeVisible();
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    expect(within(nav).getByRole('link', { current: 'page' })).toHaveAttribute('href', path);
  });

  it('renders the 404 page for unknown routes and unknown examples', async () => {
    renderApp('/nope/');
    expect(await screen.findByTestId('not-found')).toBeInTheDocument();
  });

  it('renders the 404 page for an unknown example', async () => {
    renderApp('/examples/does-not-exist/');
    expect(await screen.findByTestId('not-found')).toBeInTheDocument();
  });
});
