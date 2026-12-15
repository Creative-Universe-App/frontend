import { Button as AriaButton } from "react-aria-components";
import { Button } from "@react-spectrum/s2/Button";
import { Dialog, DialogTrigger, Heading, Content } from "@react-spectrum/s2/Dialog";
import WorkspacePreview from "./WorkspacePreview";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { WorkspaceItem } from "./workspace.types";
import ActiveWorkItem from "./ActiveWorkItem";

const titleStyle = style({ font: "title", fontWeight: "medium", color: "heading" });
const detailStyle = style({ font: "ui-sm", color: "gray-700" });
const timeStyle = style({ font: "ui", fontWeight: "medium", color: "neutral" });
const rowStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  borderRadius: "default",
  outlineColor: "focus-ring",
  outlineWidth: 2,
  outlineOffset: -2,
  outlineStyle: { default: "none", isFocusVisible: "solid" },
});

interface WorkspaceListProps {
  id: string;
  title: string;
  items: readonly WorkspaceItem[];
  compact?: boolean;
  previewLimit?: number;
  activeWork?: boolean;
}

function WorkspaceRows({ items, compact, activeWork }: Pick<WorkspaceListProps, "items" | "compact" | "activeWork">) {
  return (
    <ul className="m-0 list-none p-0">
      {items.map(item => (
        activeWork ? <ActiveWorkItem key={item.id} item={item} /> : <li key={item.id}>
          <WorkspacePreview
            title={item.title}
            description={[item.description, item.status, item.schedule && `${item.schedule.day}, ${item.schedule.time}`].filter(Boolean).join(" · ")}
            detail={item.detail}
          >
            <AriaButton className={state => `flex w-full min-w-0 items-center gap-2 text-left ${compact ? "min-h-11 px-2 py-1" : "min-h-14 px-2 py-2"} ${rowStyle(state)}`}>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className={style({ font: "ui", fontWeight: "medium" })}>{item.title}</span>
                <span className={detailStyle}>
                  {item.description}{compact && item.status ? ` · ${item.status}` : ""}
                </span>
                {!compact && item.status && <span className={style({ font: "detail", color: "neutral-subdued" })}>{item.status}</span>}
              </span>
              {item.schedule && (
                <span className="flex shrink-0 flex-col gap-0.5 text-end">
                  <span className={timeStyle}>{item.schedule.time}</span>
                  <span className={detailStyle}>{item.schedule.day}</span>
                </span>
              )}
              {!item.schedule && <ChevronRight aria-hidden="true" styles={iconStyle({ size: "S", color: "neutral" })} />}
            </AriaButton>
          </WorkspacePreview>
        </li>
      ))}
    </ul>
  );
}

export default function WorkspaceList({ id, title, items, compact = false, previewLimit, activeWork = false }: WorkspaceListProps) {
  if (!items.length) return null;
  const hasMore = previewLimit !== undefined && items.length > previewLimit;

  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-2">
      <h2 id={id} className={titleStyle}>{title}</h2>
      <WorkspaceRows items={items.slice(0, previewLimit)} compact={compact} activeWork={activeWork} />
      {hasMore && (
        <div className="self-end">
          <DialogTrigger>
            <Button variant="secondary">View all requests</Button>
            <Dialog size="M" isDismissible>
              <Heading slot="title">{title}</Heading>
              <Content><WorkspaceRows items={items} compact={compact} activeWork={activeWork} /></Content>
            </Dialog>
          </DialogTrigger>
        </div>
      )}
    </section>
  );
}
