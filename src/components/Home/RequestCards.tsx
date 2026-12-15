import { Button } from "react-aria-components";
import VectorDraw from "@react-spectrum/s2/icons/VectorDraw";
import Filmstrip from "@react-spectrum/s2/icons/Filmstrip";
import Camera from "@react-spectrum/s2/icons/Camera";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import WorkspacePreview from "./WorkspacePreview";
import type { WorkspaceAction } from "./workspace.types";

const icons = { design: VectorDraw, video: Filmstrip, photo: Camera };
const headingStyle = style({ font: "title", fontWeight: "medium", color: "heading" });
const descriptionStyle = style({ font: "ui-xs", color: "neutral-subdued" });
const requestIcon = iconStyle({ size: "L", color: "neutral" });
const cardStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  backgroundColor: { default: "layer-1", isHovered: "gray-100", isPressed: "gray-200" },
  borderRadius: "lg",
  outlineColor: { default: "focus-ring", forcedColors: "Highlight" },
  outlineWidth: 2,
  outlineOffset: 2,
  outlineStyle: { default: "none", isFocusVisible: "solid" },
  font: "ui",
  fontWeight: "medium",
  color: "neutral",
});

export default function RequestCards({ id, actions }: { id: string; actions: readonly WorkspaceAction[] }) {
  if (!actions.length) return null;
  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-2">
      <h2 id={id} className={headingStyle}>Create a request</h2>
      <ul className="m-0 grid list-none grid-cols-3 gap-2 p-0">
        {actions.map(action => {
          const Icon = action.icon ? icons[action.icon] : null;
          return (
            <li key={action.id} className="min-w-0">
              <WorkspacePreview title={action.title} description={action.description}>
                <Button aria-label={action.title} className={state => `flex h-full min-h-[100px] w-full min-w-0 flex-col items-start justify-between gap-2 border-0 p-3 text-start ${cardStyle(state)}`}>
                  {Icon && <Icon aria-hidden="true" styles={requestIcon} />}
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span>{action.shortLabel ?? action.title}</span>
                    {action.supportingText && <span className={descriptionStyle}>{action.supportingText}</span>}
                  </span>
                </Button>
              </WorkspacePreview>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
