import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { WorkspaceItem } from "../workspace.types";

const titleStyle = style({ font: "ui", fontWeight: "medium" });
const detailStyle = style({ font: "ui-sm", color: "gray-700" });

export default function UpcomingItem({ item }: { item: WorkspaceItem }) {
  const [source, ...scheduleParts] = item.description.split(" · ");
  const schedule = scheduleParts.join(" · ");
  const [day, time] = schedule.split(", ");

  return (
    <li className="flex min-h-12 min-w-0 items-center gap-2 px-2 py-2">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className={titleStyle}>{item.title}</span>
        <span className={detailStyle}>{source}</span>
      </div>
      {schedule && (
        <div className="flex shrink-0 flex-col gap-0.5 text-end">
          {time && <span className={titleStyle}>{time}</span>}
          <span className={detailStyle}>{day}</span>
        </div>
      )}
    </li>
  );
}
