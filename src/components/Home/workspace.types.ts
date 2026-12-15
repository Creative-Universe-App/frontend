import type { HomeRole } from "./home.types";

export interface WorkspaceItem {
  id: string;
  title: string;
  description: string;
  status?: string;
  schedule?: { day: string; time: string };
  detail?: string;
}

export interface UpcomingEntry {
  id: string;
  title: string;
  description: string;
  schedule?: { day?: string; time?: string };
  detail?: string;
}

export interface WorkspaceAction {
  icon?: "design" | "video" | "photo";
  id: string;
  title: string;
  shortLabel?: string;
  supportingText?: string;
  description: string;
}

export interface WorkspaceConfig {
  primary?: { title: string; items: readonly WorkspaceItem[] };
  upcoming?: readonly UpcomingEntry[];
  dashboard?: WorkspaceAction;
  actions: readonly WorkspaceAction[];
  access: readonly WorkspaceAction[];
}

export type WorkspaceByRole = Record<HomeRole, WorkspaceConfig>;
