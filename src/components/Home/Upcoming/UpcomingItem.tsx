import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { UpcomingEntry } from "../workspace.types";

const titleStyle = style({ font: "ui", fontWeight: "medium" });
const detailStyle = style({ font: "ui-sm", color: "gray-700" });

export default function UpcomingItem({ item }: { item: UpcomingEntry }) {
  const { day, time } = item.schedule ?? {};

  return (
    <li className="flex min-h-12 min-w-0 items-center gap-2 px-2 py-2">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className={titleStyle}>{item.title}</span>
        <span className={detailStyle}>{item.description}</span>
      </div>
      {(day || time) && (
        <div className="flex shrink-0 flex-col gap-0.5 text-end">
          {time && <span className={titleStyle}>{time}</span>}
          {day && <span className={detailStyle}>{day}</span>}
        </div>
      )}
    </li>
  );
}
