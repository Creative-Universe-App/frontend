import ExplorerTable from "./ExplorerTable";

export interface InventoryEntry {
  id: string;
  name: string;
  classification: string;
}

interface InventoryProps {
  title: string;
  nameLabel: string;
  classificationLabel: string;
  emptyMessage: string;
  items: readonly InventoryEntry[];
}

export default function InventoryTable({ title, nameLabel, classificationLabel, emptyMessage, items }: InventoryProps) {
  return (
    <ExplorerTable
      headingId="explorer-inventory-heading"
      title={title}
      columns={[
        { id: "name", label: nameLabel },
        { id: "classification", label: classificationLabel },
      ]}
      rows={items.map(item => ({
        id: item.id,
        cells: { name: item.name, classification: item.classification },
      }))}
      emptyMessage={emptyMessage}
      scrollable
    />
  );
}
