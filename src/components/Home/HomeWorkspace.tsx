import OperationalAttention from "@/components/OperationalAttention";
import AttentionPanel from "./AttentionPanel";
import WorkspaceShortcuts from "./WorkspaceShortcuts";
import RequestCards from "./RequestCards";
import WorkList from "./WorkList";
import Upcoming from "./Upcoming/index";
import { getHomeConfig } from "./home.config";
import type { HomeRole } from "./home.types";
import { workspaceByRole } from "./workspace.data";
import type { WorkspaceConfig } from "./workspace.types";
import styles from "./Home.module.css";

export default function HomeWorkspace({ role }: { role: HomeRole }) {
  const { attention, operational, operationalRole } = getHomeConfig(role);
  const workspace: WorkspaceConfig = workspaceByRole[role];
  const isRequestWorkspace = role === "user";
  const sectionId = `home-${role}`;

  return (
    <div className="grid min-w-0 gap-8">
      {isRequestWorkspace && (
        <RequestCards id={`${sectionId}-quick-actions`} actions={workspace.actions} />
      )}
      {workspace.primary && (
        <WorkList
          id={`${sectionId}-primary`}
          {...workspace.primary}
          previewLimit={3}
          viewAllLabel={isRequestWorkspace ? "View all requests" : "View all work"}
        />
      )}
      {operationalRole && <OperationalAttention role={operationalRole} items={operational} isCollapsible={false} />}
      <AttentionPanel headingId={`${sectionId}-attention`} items={attention} role={role} isCollapsible={false} />
      {workspace.upcoming && (
        <div className={styles.upcoming}>
          <Upcoming id={`${sectionId}-upcoming`} items={workspace.upcoming} />
        </div>
      )}
      <WorkspaceShortcuts id={`${sectionId}-shortcuts`} title="Shortcuts" actions={isRequestWorkspace ? workspace.access : [...workspace.actions, ...workspace.access]} />
    </div>
  );
}
