import { Button } from "react-aria-components";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import WorkspacePreview from "./WorkspacePreview";
import type { WorkspaceItem } from "./workspace.types";

import { workspaceRowStyle } from "./workspace.styles";
import { getWorkspacePreviewDescription } from "./workspace.utils";

export default function ActiveWorkItem({ item }: { item: WorkspaceItem }) {
  return (
    <li>
      <WorkspacePreview
        title={item.title}
        description={getWorkspacePreviewDescription(item)}
        detail={item.detail}
      >
        <Button className={state => `flex min-h-12 w-full min-w-0 items-center gap-2 px-2 py-2 text-left ${workspaceRowStyle(state)}`}>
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
