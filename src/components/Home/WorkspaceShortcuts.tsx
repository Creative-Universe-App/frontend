import { useRouter } from "next/navigation";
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
import { CompactSection } from "@/components/SectionHeader";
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
const labelStyle = style({ font: "ui-xs", color: "neutral" });
const buttonStyle = style<{ isFocusVisible: boolean }>({
  borderRadius: "default",
  outlineColor: { default: "focus-ring", forcedColors: "Highlight" },
  outlineWidth: 2,
  outlineOffset: 2,
  outlineStyle: { default: "none", isFocusVisible: "solid" },
});
const iconSurface = style<{ isHovered: boolean; isPressed: boolean }>({
  backgroundColor: { default: "gray-100", isHovered: "gray-200", isPressed: "gray-300" },
  borderRadius: "default",
});
const shortcutIcon = iconStyle({ size: "L", color: "neutral" });

export default function WorkspaceShortcuts({ id, title, actions }: { id: string; title: string; actions: readonly WorkspaceAction[] }) {
  const router = useRouter();
  if (!actions.length) return null;
  return (
    <CompactSection headingId={id} title={title}>
      <ul className="m-0 grid list-none grid-cols-5 gap-x-1 gap-y-3 p-0 md:flex md:flex-wrap md:justify-start">
        {actions.map(action => {
          const Icon = icons[action.id as keyof typeof icons] ?? Project;
          return (
            <li key={action.id} className="min-w-0 md:w-[84px]">
              <WorkspacePreview title={action.title} description={action.description}>
                <Button onPress={action.id === "odcs" ? () => router.push("/odcs") : undefined} className={state => `flex h-full w-full flex-col items-center gap-1 border-0 bg-transparent p-0 text-center shadow-none ${buttonStyle(state)}`}>
                  {state => <>
                    <span className={`flex h-11 w-11 items-center justify-center ${iconSurface(state)}`}><Icon aria-hidden="true" styles={shortcutIcon} /></span>
                    <span className={`max-w-full [overflow-wrap:anywhere] ${labelStyle}`}>{action.title}</span>
                  </>}
                </Button>
              </WorkspacePreview>
            </li>
          );
        })}
      </ul>
    </CompactSection>
  );
}
