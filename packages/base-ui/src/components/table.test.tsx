import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from './table.tsx';

function renderTable() {
  return render(
    <Table>
      <TableCaption>Recent invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow data-state="selected">
          <TableCell>INV001</TableCell>
          <TableCell>$250.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>INV002</TableCell>
          <TableCell>$150.00</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell>$400.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>,
  );
}

describe('Table', () => {
  it('renders an accessible table named by its caption', () => {
    renderTable();
    const table = screen.getByRole('table', { name: 'Recent invoices' });
    expect(table).toHaveAttribute('data-slot', 'table');
    expect(table.parentElement).toHaveAttribute('data-slot', 'table-container');
  });

  it('renders column headers, rows and cells', () => {
    renderTable();
    expect(screen.getAllByRole('columnheader').map((th) => th.textContent)).toEqual([
      'Invoice',
      'Amount',
    ]);
    expect(screen.getAllByRole('row')).toHaveLength(4);
    expect(screen.getByRole('cell', { name: 'INV001' })).toHaveAttribute('data-slot', 'table-cell');
  });

  it('applies data-slot attributes to each section', () => {
    const { container } = renderTable();
    for (const slot of [
      'table-header',
      'table-body',
      'table-footer',
      'table-row',
      'table-head',
      'table-caption',
    ]) {
      expect(container.querySelector(`[data-slot="${slot}"]`)).toBeInTheDocument();
    }
  });

  it('passes through row state and custom classes', () => {
    renderTable();
    const [, selectedRow] = screen.getAllByRole('row');
    expect(selectedRow).toHaveAttribute('data-state', 'selected');
    const footer = screen.getByText('Total').closest('tfoot');
    expect(footer).not.toBeNull();
    expect(within(footer as HTMLElement).getByText('$400.00')).toBeInTheDocument();
  });
});
