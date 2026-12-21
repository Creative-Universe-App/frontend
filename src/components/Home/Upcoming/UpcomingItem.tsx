import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { UpcomingEntry } from "../workspace.types";

const titleStyle = style({ font: "ui", fontWeight: "medium" });
const detailStyle = style({ font: "ui-sm", color: "gray-700" });
const compactDetail = style({ font: "ui-xs", color: "neutral-subdued" });

export default function UpcomingItem({ item, datePosition }: { item: UpcomingEntry; datePosition: "leading" | "trailing" }) {
  const { day, time } = item.schedule ?? {};
  const leadingDate = datePosition === "leading";

  return (
    <li className={`flex min-h-12 min-w-0 items-center gap-2 py-2 ${leadingDate ? "px-3" : "px-2"}`}>
      {leadingDate && <span className={`w-12 shrink-0 ${titleStyle}`}>{day}</span>}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 wrap-anywhere">
        <span className={titleStyle}>{item.title}</span>
        <span className={leadingDate ? compactDetail : detailStyle}>{item.description}</span>
      </div>
      {(time || (!leadingDate && day)) && (
        <div className="flex shrink-0 flex-col gap-0.5 text-end">
          {time && <span className={titleStyle}>{time}</span>}
          {!leadingDate && day && <span className={detailStyle}>{day}</span>}
        </div>
      )}
    </li>
  );
}
