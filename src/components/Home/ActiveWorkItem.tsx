import { Button } from "react-aria-components";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import WorkspacePreview from "./WorkspacePreview";
import type { WorkspaceItem } from "./workspace.types";

const rowStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  borderRadius: "default",
  outlineColor: "focus-ring",
  outlineWidth: 2,
  outlineOffset: -2,
  outlineStyle: { default: "none", isFocusVisible: "solid" },
});

export default function ActiveWorkItem({ item }: { item: WorkspaceItem }) {
  return (
    <li>
      <WorkspacePreview
        title={item.title}
        description={[item.description, item.status, item.schedule && `${item.schedule.day}, ${item.schedule.time}`].filter(Boolean).join(" · ")}
        detail={item.detail}
      >
        <Button className={state => `flex min-h-12 w-full min-w-0 items-center gap-2 px-2 py-2 text-left ${rowStyle(state)}`}>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className={style({ font: "ui", fontWeight: "medium" })}>{item.title}</span>
            <span className={style({ font: "ui-sm", color: "gray-700" })}>{item.description.split(" · ")[0]}</span>
          </span>
          {item.status && <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{item.status}</span>}
          {item.schedule ? (
            <span className="flex shrink-0 flex-col gap-0.5 text-end">
              <span className={style({ font: "ui", fontWeight: "medium", color: "neutral" })}>{item.schedule.time}</span>
              <span className={style({ font: "ui-sm", color: "gray-700" })}>{item.schedule.day}</span>
            </span>
          ) : <ChevronRight aria-hidden="true" styles={iconStyle({ size: "S", color: "neutral" })} />}
        </Button>
      </WorkspacePreview>
    </li>
  );
}
