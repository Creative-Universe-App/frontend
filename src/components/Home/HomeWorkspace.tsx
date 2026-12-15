import OperationalAttention from "@/components/OperationalAttention";
import AttentionPanel from "./AttentionPanel";
import DashboardAccess from "./DashboardAccess";
import WorkspaceActions from "./WorkspaceActions";
import WorkspaceList from "./WorkspaceList";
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
      {workspace.dashboard && <DashboardAccess action={workspace.dashboard} />}
      {isRequestWorkspace && (
        <WorkspaceActions id={`${sectionId}-quick-actions`} title="Create a request" actions={workspace.actions} variant="compact" />
      )}
      {workspace.primary && (
        <WorkspaceList id={`${sectionId}-primary`} {...workspace.primary} compact={isRequestWorkspace} activeWork={role === "creative"} previewLimit={isRequestWorkspace ? 3 : undefined} />
      )}
      {operationalRole && <OperationalAttention role={operationalRole} items={operational} isCollapsible={false} />}
      <AttentionPanel headingId={`${sectionId}-attention`} items={attention} role={role} isCollapsible={false} />
      {workspace.upcoming && (
        <div className={styles.upcoming}>
          <WorkspaceList id={`${sectionId}-upcoming`} title="Upcoming" items={workspace.upcoming} />
        </div>
      )}
      {isRequestWorkspace ? (
        <WorkspaceList id={`${sectionId}-quick-access`} title="Quick Access" items={workspace.access} />
      ) : (
        <>
          <WorkspaceActions id={`${sectionId}-quick-actions`} title="Quick Actions" actions={workspace.actions} />
          <WorkspaceActions id={`${sectionId}-quick-access`} title="Quick Access" actions={workspace.access} />
        </>
      )}
    </div>
  );
}
