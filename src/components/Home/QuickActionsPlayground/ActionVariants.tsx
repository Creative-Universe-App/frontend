import WorkspacePreview from "../WorkspacePreview";
import { Button as AriaButton } from "react-aria-components";
import { ActionButtonGroup, ActionButton, Text } from "@react-spectrum/s2/ActionButtonGroup";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import VectorDraw from "@react-spectrum/s2/icons/VectorDraw";
import Filmstrip from "@react-spectrum/s2/icons/Filmstrip";
import Camera from "@react-spectrum/s2/icons/Camera";
import styles from "./ActionVariants.module.css";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { WorkspaceAction } from "../workspace.types";

const tileStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  backgroundColor: { default: "layer-1", isHovered: "gray-100", isPressed: "gray-200" },
  borderColor: "gray-300",
  borderWidth: 1,
  borderStyle: "solid",
  borderRadius: "lg",
  outlineColor: { default: "focus-ring", forcedColors: "Highlight" },
  outlineWidth: 2,
  outlineOffset: 2,
  outlineStyle: { default: "none", isFocusVisible: "solid" },
  font: "ui",
  fontWeight: "medium",
  color: "neutral",
});

const actionIcons = { design: VectorDraw, video: Filmstrip, photo: Camera };
const requestIcon = iconStyle({ size: "L", color: "neutral" });
const largeIcon = iconStyle({ size: "XL", color: "neutral" });
const chevron = iconStyle({ size: "S", color: "neutral" });
const descriptionStyle = style({ font: "ui-sm", fontWeight: "normal", color: "gray-700" });

export type ActionVariant = "tiles" | "horizontal" | "centered" | "compact" | "descriptive";

interface ActionVariantsProps {
  actions: readonly WorkspaceAction[];
  variant: ActionVariant;
}

const layouts = {
  tiles: { list: `gap-3 ${styles.tiles}`, button: "min-h-28 flex-col items-start justify-between gap-3" },
  horizontal: { list: `gap-3 ${styles.horizontal}`, button: "min-h-16 items-center gap-3" },
  centered: { list: `gap-3 ${styles.centered}`, button: "min-h-20 flex-col items-center justify-center gap-2" },
  descriptive: { list: `gap-2 ${styles.descriptive}`, button: "min-h-20 items-center gap-3" },
};

export default function ActionVariants({ actions, variant }: ActionVariantsProps) {
  if (!actions.length) return null;

  if (variant === "compact") {
    return (
      <ActionButtonGroup aria-label="Request types" size="M" density="compact" isQuiet>
        {actions.map(action => {
          const Icon = action.icon ? actionIcons[action.icon] : null;
          return (
            <WorkspacePreview key={action.id} title={action.title} description={action.description}>
              <ActionButton aria-label={action.title}>
                {Icon && <Icon aria-hidden="true" />}
                <Text>{action.shortLabel ?? action.title}</Text>
              </ActionButton>
            </WorkspacePreview>
          );
        })}
      </ActionButtonGroup>
    );
  }

  const { list, button } = layouts[variant];
  const alignment = variant === "centered" ? "px-2 py-3 text-center" : "p-3 text-left";

  return (
    <ul className={`m-0 grid list-none p-0 ${list}`}>
      {actions.map(action => {
        const Icon = action.icon ? actionIcons[action.icon] : null;
        return (
          <li key={action.id} className="min-w-0">
            <WorkspacePreview title={action.title} description={action.description}>
              <AriaButton className={state => `flex h-full w-full ${button} ${alignment} ${tileStyle(state)}`}>
                {Icon && <Icon aria-hidden="true" styles={variant === "tiles" ? largeIcon : requestIcon} />}
                {variant === "descriptive" ? (
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span>{action.title}</span>
                    <span className={descriptionStyle}>{action.description}</span>
                  </span>
                ) : (
                  <span className={variant === "horizontal" ? "min-w-0 flex-1" : undefined}>{action.title}</span>
                )}
                {variant !== "centered" && <ChevronRight aria-hidden="true" styles={chevron} />}
              </AriaButton>
            </WorkspacePreview>
          </li>
        );
      })}
    </ul>
  );
}
