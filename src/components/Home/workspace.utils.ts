import type { WorkspaceItem } from "./workspace.types";

export function getWorkspacePreviewDescription(item: WorkspaceItem) {
  return [item.description, item.status, item.schedule && `${item.schedule.day}, ${item.schedule.time}`]
    .filter(Boolean).join(" · ");
}
