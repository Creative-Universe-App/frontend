import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { WorkspaceItem } from "../workspace.types";
import UpcomingItem from "./UpcomingItem";

const headingStyle = style({ font: "title", fontWeight: "medium", color: "heading" });
const listStyle = style({
  backgroundColor: "base",
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: { default: "gray-200", forcedColors: "ButtonBorder" },
  borderRadius: "default",
});

export default function Upcoming({ id, items }: { id: string; items: readonly WorkspaceItem[] }) {
  if (!items.length) return null;

  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-2">
      <h2 id={id} className={headingStyle}>Upcoming</h2>
      <ul className={`m-0 list-none p-2 ${listStyle}`}>
        {items.map(item => <UpcomingItem key={item.id} item={item} />)}
      </ul>
    </section>
  );
}
