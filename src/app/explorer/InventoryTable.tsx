import { SectionHeader } from "@/components/SectionHeader";
import { TableView, TableHeader, Column, TableBody, Row, Cell } from "@react-spectrum/s2/TableView";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export interface InventoryEntry {
  id: string;
  name: string;
  classification: string;
}

const emptyStyle = style({ font: "body-sm", color: "neutral-subdued" });

interface InventoryProps {
  title: string;
  nameLabel: string;
  classificationLabel: string;
  emptyMessage: string;
  items: readonly InventoryEntry[];
}

export default function InventoryTable({ title, nameLabel, classificationLabel, emptyMessage, items }: InventoryProps) {
  return (
    <section aria-labelledby="explorer-inventory-heading" className="flex min-w-0 flex-col gap-3">
      <SectionHeader title={title} headingId="explorer-inventory-heading" />
      <TableView aria-labelledby="explorer-inventory-heading" selectionMode="none" styles={style({ width: "full", height: 240 })}>
        <TableHeader>
          <Column id="name" isRowHeader>{nameLabel}</Column>
          <Column id="classification">{classificationLabel}</Column>
        </TableHeader>
        <TableBody items={items} renderEmptyState={() => <p className={emptyStyle}>{emptyMessage}</p>}>
          {item => (
            <Row id={item.id}>
              <Cell>{item.name}</Cell>
              <Cell>{item.classification}</Cell>
            </Row>
          )}
        </TableBody>
      </TableView>
    </section>
  );
}
