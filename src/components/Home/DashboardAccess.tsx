import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { WorkspaceAction } from "./workspace.types";

export default function DashboardAccess({ action }: { action: WorkspaceAction }) {
  return (
    <section aria-label={action.title} className="min-w-0">
      <LinkButton href={action.id === "admin-dashboard" ? "/dashboard/admin" : "/dashboard/management"} variant="primary">
        Dashboard
      </LinkButton>
      <p className={`mt-2 ${style({ font: "ui-sm", color: "gray-700" })}`}>{action.description}</p>
    </section>
  );
}
