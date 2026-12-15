import { Button } from "react-aria-components";
import Briefcase from "@react-spectrum/s2/icons/Briefcase";
import ChartBarVert from "@react-spectrum/s2/icons/ChartBarVert";
import VectorDraw from "@react-spectrum/s2/icons/VectorDraw";
import Project from "@react-spectrum/s2/icons/Project";
import Building from "@react-spectrum/s2/icons/Building";
import HelpCircle from "@react-spectrum/s2/icons/HelpCircle";
import FileUser from "@react-spectrum/s2/icons/FileUser";
import ProjectCreate from "@react-spectrum/s2/icons/ProjectCreate";
import FileAdd from "@react-spectrum/s2/icons/FileAdd";
import ChartPie from "@react-spectrum/s2/icons/ChartPie";
import UserSettings from "@react-spectrum/s2/icons/UserSettings";
import UsersLock from "@react-spectrum/s2/icons/UsersLock";
import History from "@react-spectrum/s2/icons/History";
import Settings from "@react-spectrum/s2/icons/Settings";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import WorkspacePreview from "./WorkspacePreview";
import type { WorkspaceAction } from "./workspace.types";

const icons = {
  "open-work": Briefcase, "open-report": ChartBarVert, odcs: VectorDraw,
  "creative-space": Project, retail: Building, support: HelpCircle,
  "my-tickets": FileUser, "big-project": ProjectCreate, "create-form": FileAdd,
  "review-assessment": ChartPie, "manage-accounts": UserSettings,
  "support-queue": HelpCircle, permissions: UsersLock, activity: History,
  operations: Settings,
};
const headingStyle = style({ font: "title", fontWeight: "medium", color: "heading" });
const labelStyle = style({ font: "ui-xs", color: "neutral" });
const buttonStyle = style<{ isFocusVisible: boolean }>({
  borderRadius: "default",
  outlineColor: { default: "focus-ring", forcedColors: "Highlight" },
  outlineWidth: 2,
  outlineOffset: 2,
  outlineStyle: { default: "none", isFocusVisible: "solid" },
});
const iconSurface = style<{ isHovered: boolean; isPressed: boolean }>({
  backgroundColor: { default: "accent-subtle", isHovered: "accent-200", isPressed: "accent-300" },
  borderRadius: "default",
});
const shortcutIcon = iconStyle({ size: "L", color: "accent" });

export default function WorkspaceShortcuts({ id, title, actions }: { id: string; title: string; actions: readonly WorkspaceAction[] }) {
  if (!actions.length) return null;
  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-2">
      <h2 id={id} className={headingStyle}>{title}</h2>
      <ul className="m-0 flex list-none flex-wrap justify-start gap-1 p-0">
        {actions.map(action => {
          const Icon = icons[action.id as keyof typeof icons] ?? Project;
          return (
            <li key={action.id} className="w-[84px]">
              <WorkspacePreview title={action.title} description={action.description}>
                <Button className={state => `flex w-full flex-col items-center gap-1 border-0 bg-transparent p-0 text-center shadow-none ${buttonStyle(state)}`}>
                  {state => <>
                    <span className={`flex h-11 w-11 items-center justify-center ${iconSurface(state)}`}><Icon aria-hidden="true" styles={shortcutIcon} /></span>
                    <span className={labelStyle}>{action.title}</span>
                  </>}
                </Button>
              </WorkspacePreview>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
