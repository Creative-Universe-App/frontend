import { SectionHeader } from "@/components/SectionHeader";
import { TableView, TableHeader, Column, TableBody, Row, Cell } from "@react-spectrum/s2/TableView";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface ComponentEntry {
  id: string;
  name: string;
  category: string;
}

const emptyStyle = style({ font: "body-sm", color: "neutral-subdued" });

export default function ComponentInventory({ items }: { items: readonly ComponentEntry[] }) {
  return (
    <section aria-labelledby="component-inventory-heading" className="flex min-w-0 flex-col gap-3">
      <SectionHeader title="All Components" headingId="component-inventory-heading" />
      <TableView aria-labelledby="component-inventory-heading" selectionMode="none" styles={style({ width: "full", height: 240 })}>
        <TableHeader>
          <Column id="component" isRowHeader>Component</Column>
          <Column id="category">Category</Column>
        </TableHeader>
        <TableBody items={items} renderEmptyState={() => <p className={emptyStyle}>No components indexed</p>}>
          {item => (
            <Row id={item.id}>
              <Cell>{item.name}</Cell>
              <Cell>{item.category}</Cell>
            </Row>
          )}
        </TableBody>
      </TableView>
    </section>
  );
}
