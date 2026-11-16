import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from './item.tsx';

describe('Item', () => {
  it('renders a div with slot, variant and size data attributes by default', () => {
    render(<Item data-testid="item">Content</Item>);
    const item = screen.getByTestId('item');
    expect(item.tagName).toBe('DIV');
    expect(item).toHaveAttribute('data-slot', 'item');
    expect(item).toHaveAttribute('data-variant', 'default');
    expect(item).toHaveAttribute('data-size', 'default');
  });

  it('reflects variant and size props', () => {
    render(
      <Item data-testid="item" variant="outline" size="sm">
        Outline
      </Item>,
    );
    const item = screen.getByTestId('item');
    expect(item).toHaveAttribute('data-variant', 'outline');
    expect(item).toHaveAttribute('data-size', 'sm');
    expect(item).toHaveClass('border-border');
  });

  it('composes media, content, title, description and actions', async () => {
    const onClick = vi.fn<() => void>();
    render(
      <Item data-testid="item">
        <ItemMedia variant="icon" data-testid="media">
          <svg aria-hidden="true" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Basic item</ItemTitle>
          <ItemDescription>A simple item with a title and description.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <button type="button" onClick={onClick}>
            Open
          </button>
        </ItemActions>
      </Item>,
    );
    const item = screen.getByTestId('item');
    expect(screen.getByTestId('media')).toHaveAttribute('data-variant', 'icon');
    expect(screen.getByText('Basic item')).toHaveAttribute('data-slot', 'item-title');
    expect(screen.getByText(/simple item/)).toHaveAttribute('data-slot', 'item-description');
    for (const slot of ['item-media', 'item-content', 'item-actions']) {
      expect(item.querySelector(`[data-slot="${slot}"]`)).toBeInTheDocument();
    }
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders as a link via the render prop', () => {
    render(
      <Item
        render={({ children, ...props }) => (
          <a href="/settings" {...props}>
            {children}
          </a>
        )}
        variant="muted"
      >
        <ItemContent>
          <ItemTitle>Settings</ItemTitle>
        </ItemContent>
      </Item>,
    );
    const link = screen.getByRole('link', { name: 'Settings' });
    expect(link).toHaveAttribute('href', '/settings');
    expect(link).toHaveAttribute('data-slot', 'item');
    expect(link).toHaveAttribute('data-variant', 'muted');
  });

  it('groups items in a list with separators', () => {
    render(
      <ItemGroup>
        <Item role="listitem">First</Item>
        <ItemSeparator />
        <Item role="listitem">Second</Item>
      </ItemGroup>,
    );
    const list = screen.getByRole('list');
    expect(list).toHaveAttribute('data-slot', 'item-group');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('separator')).toHaveAttribute('data-slot', 'item-separator');
  });

  it('renders header and footer slots', () => {
    render(
      <Item>
        <ItemHeader>Header</ItemHeader>
        <ItemFooter>Footer</ItemFooter>
      </Item>,
    );
    expect(screen.getByText('Header')).toHaveAttribute('data-slot', 'item-header');
    expect(screen.getByText('Footer')).toHaveAttribute('data-slot', 'item-footer');
  });
});
