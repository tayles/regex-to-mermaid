import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FolderIcon } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from './empty.tsx';

describe('Empty', () => {
  it('renders title, description and content with data-slot attributes', () => {
    render(
      <Empty data-testid="empty">
        <EmptyHeader data-testid="header">
          <EmptyTitle>No projects</EmptyTitle>
          <EmptyDescription>Create your first project.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>Content</EmptyContent>
      </Empty>,
    );
    expect(screen.getByTestId('empty')).toHaveAttribute('data-slot', 'empty');
    expect(screen.getByTestId('header')).toHaveAttribute('data-slot', 'empty-header');
    expect(screen.getByText('No projects')).toHaveAttribute('data-slot', 'empty-title');
    expect(screen.getByText('Create your first project.')).toHaveAttribute(
      'data-slot',
      'empty-description',
    );
    expect(screen.getByText('Content')).toHaveAttribute('data-slot', 'empty-content');
  });

  it('defaults EmptyMedia to the default variant', () => {
    render(<EmptyMedia data-testid="media" />);
    const media = screen.getByTestId('media');
    expect(media).toHaveAttribute('data-slot', 'empty-icon');
    expect(media).toHaveAttribute('data-variant', 'default');
  });

  it('applies the icon variant to EmptyMedia', () => {
    render(
      <EmptyMedia data-testid="media" variant="icon">
        <FolderIcon />
      </EmptyMedia>,
    );
    const media = screen.getByTestId('media');
    expect(media).toHaveAttribute('data-variant', 'icon');
    expect(media).toHaveClass('bg-muted');
  });

  it('renders actions that respond to clicks', async () => {
    const onClick = vi.fn<() => void>();
    render(
      <Empty>
        <EmptyContent>
          <button type="button" onClick={onClick}>
            Create project
          </button>
        </EmptyContent>
      </Empty>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Create project' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
