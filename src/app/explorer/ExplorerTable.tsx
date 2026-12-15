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
const tableStyle = style({ width: "full", maxWidth: "full", minWidth: 0, height: 240 });

export default function ExplorerTable({ headingId, title, description, columns, rows, emptyMessage }: ExplorerTableProps) {
  return (
    <section aria-labelledby={headingId} className="flex w-full min-w-0 max-w-full flex-col gap-3">
      <SectionHeader title={title} headingId={headingId} description={description} />
      <TableView aria-labelledby={headingId} selectionMode="none" overflowMode="wrap" styles={tableStyle}>
        <TableHeader>
          {columns.map((column, index) => (
            <Column key={column.id} id={column.id} isRowHeader={index === 0} width="1fr" minWidth={0}>
              <span className="min-w-0 whitespace-normal [overflow-wrap:anywhere]">{column.label}</span>
            </Column>
          ))}
        </TableHeader>
        <TableBody items={rows} dependencies={[columns]} renderEmptyState={() => <p className={emptyStyle}>{emptyMessage}</p>}>
          {row => (
            <Row id={row.id}>
              {columns.map(column => <Cell key={column.id} id={column.id}><span className="block min-w-0 whitespace-normal [overflow-wrap:anywhere]">{row.cells[column.id] ?? ""}</span></Cell>)}
            </Row>
          )}
        </TableBody>
      </TableView>
    </section>
  );
}
