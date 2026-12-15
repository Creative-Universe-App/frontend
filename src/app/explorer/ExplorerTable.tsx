import { SectionHeader } from "@/components/SectionHeader";
import { TableView, TableHeader, Column, TableBody, Row, Cell } from "@react-spectrum/s2/TableView";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface ExplorerColumn {
  id: string;
  label: string;
}

interface ExplorerRow {
  id: string;
  cells: Readonly<Record<string, string>>;
}

export interface ExplorerTableProps {
  headingId: string;
  title: string;
  description?: string;
  columns: readonly ExplorerColumn[];
  rows: readonly ExplorerRow[];
  emptyMessage: string;
}

const emptyStyle = style({ font: "body-sm", color: "neutral-subdued" });
const tableStyle = style({ width: "full", height: 240 });

export default function ExplorerTable({ headingId, title, description, columns, rows, emptyMessage }: ExplorerTableProps) {
  return (
    <section aria-labelledby={headingId} className="flex min-w-0 flex-col gap-3">
      <SectionHeader title={title} headingId={headingId} description={description} />
      <TableView aria-labelledby={headingId} selectionMode="none" styles={tableStyle}>
        <TableHeader>
          {columns.map((column, index) => (
            <Column key={column.id} id={column.id} isRowHeader={index === 0}>{column.label}</Column>
          ))}
        </TableHeader>
        <TableBody items={rows} dependencies={[columns]} renderEmptyState={() => <p className={emptyStyle}>{emptyMessage}</p>}>
          {row => (
            <Row id={row.id}>
              {columns.map(column => <Cell key={column.id} id={column.id}>{row.cells[column.id] ?? ""}</Cell>)}
            </Row>
          )}
        </TableBody>
      </TableView>
    </section>
  );
}
