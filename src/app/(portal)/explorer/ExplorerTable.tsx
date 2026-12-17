import { SectionHeader } from "@/components/SectionHeader";
import { TableView, TableHeader, Column, TableBody, Row, Cell } from "@react-spectrum/s2/TableView";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

type ColumnWidth = `${number}fr`;

interface ExplorerColumn {
  id: string;
  label: string;
  width?: ColumnWidth;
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
  scrollable?: boolean;
}

const emptyStyle = style({ font: "body-sm", color: "neutral-subdued" });
const tableStyle = style({
  width: "full",
  maxWidth: "full",
  minWidth: 0,
  height: 240,
});
const tableBorder = style({ borderWidth: 1, borderStyle: "solid", borderColor: "gray-200", borderRadius: "lg" });
const tableHeading = style({ font: "ui-sm", color: "heading", backgroundColor: "layer-1" });
const rowBorder = style({ borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "gray-200" });
const cellClass = "px-3 py-2 text-start align-top [overflow-wrap:anywhere]";

function DetailTable({ headingId, columns, rows, emptyMessage }: Pick<ExplorerTableProps, "headingId" | "columns" | "rows" | "emptyMessage">) {
  const weights = columns.map(column => Number.parseFloat(column.width ?? "1fr"));
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);

  return (
    <div className={tableBorder}>
      <table aria-labelledby={headingId} className="w-full table-fixed border-collapse">
        <colgroup>
          {columns.map((column, index) => (
            <col key={column.id} style={{ width: `${weights[index] / totalWeight * 100}%` }} />
          ))}
        </colgroup>
        <thead className={tableHeading}>
          <tr>
            {columns.map(column => <th key={column.id} scope="col" className={cellClass}>{column.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.id} className={rowBorder}>
              {columns.map((column, index) => index === 0 ? (
                <th key={column.id} scope="row" className={`${cellClass} font-normal`}>{row.cells[column.id]}</th>
              ) : (
                <td key={column.id} className={cellClass}>{row.cells[column.id]}</td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr className={rowBorder}><td colSpan={columns.length} className={`${cellClass} ${emptyStyle}`}>{emptyMessage}</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function ExplorerTable({ headingId, title, description, columns, rows, emptyMessage, scrollable = false }: ExplorerTableProps) {
  return (
    <section aria-labelledby={headingId} className="flex w-full min-w-0 max-w-full flex-col gap-3">
      <SectionHeader title={title} headingId={headingId} description={description} />
      {scrollable ? <TableView
        aria-labelledby={headingId}
        selectionMode="none"
        overflowMode="wrap"
        styles={tableStyle}
      >
        <TableHeader>
          {columns.map((column, index) => (
            <Column key={column.id} id={column.id} isRowHeader={index === 0} width={column.width ?? "1fr"} minWidth={0}>
              <span className="min-w-0 whitespace-normal [overflow-wrap:anywhere]">{column.label}</span>
            </Column>
          ))}
        </TableHeader>
        <TableBody items={rows} dependencies={[columns]} renderEmptyState={() => <p className={emptyStyle}>{emptyMessage}</p>}>
          {row => (
            <Row id={`row:${row.id}`}>
              {columns.map(column => <Cell key={column.id}><span className="block min-w-0 whitespace-normal [overflow-wrap:anywhere]">{row.cells[column.id] ?? ""}</span></Cell>)}
            </Row>
          )}
        </TableBody>
      </TableView> : <DetailTable headingId={headingId} columns={columns} rows={rows} emptyMessage={emptyMessage} />}
    </section>
  );
}
