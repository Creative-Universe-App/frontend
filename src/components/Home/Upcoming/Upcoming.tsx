import { CompactSection } from "@/components/SectionHeader";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { UpcomingEntry } from "../workspace.types";
import UpcomingItem from "./UpcomingItem";

const listStyle = style({
  backgroundColor: "base",
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: { default: "gray-200", forcedColors: "ButtonBorder" },
  borderRadius: "default",
});

export default function Upcoming({ id, items }: { id: string; items: readonly UpcomingEntry[] }) {
  if (!items.length) return null;

  return (
    <CompactSection headingId={id} title="Upcoming">
      <ul className={`m-0 list-none p-2 ${listStyle}`}>
        {items.map(item => <UpcomingItem key={item.id} item={item} />)}
      </ul>
    </CompactSection>
  );
}
