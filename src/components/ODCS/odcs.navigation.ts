import type { Role } from "./odcs.data";

export const roleLabels = {
  client: "Client",
  design: "Creative Designer",
  video: "Creative Video",
  analyst: "Creative Video Analyst",
  creator: "Content Creator",
  supervisor: "SPV Design",
  manager: "Manager",
} as const;

export type NavigationRole = keyof typeof roleLabels;

const workspace = ["Overview", "My Tasks", "Schedule"];
const management = ["Reports", "Settings"];

export const navigation: Record<NavigationRole, Record<string, string[]>> = {
  client: { Workspace: ["Overview", "My Requests", "Drafts"] },
  design: { Workspace: workspace, Production: ["Brief Review", "Queue", "Revisions"] },
  video: { Workspace: workspace, Production: ["Shooting", "Editing", "Revisions"] },
  analyst: { Workspace: workspace, "Pre-Production": ["Scripting", "Timeline", "Revisions"] },
  creator: { Workspace: workspace, "Pre-Production": ["Scripting", "Storyboard"], Production: ["Shooting", "Revisions"] },
  supervisor: {
    Workspace: ["Overview", "My Requests", "My Tasks", "Team Tasks", "Schedule"],
    Operations: ["Queue", "Reviews", "Approvals"],
    Management: management,
  },
  manager: {
    Workspace: ["Overview", "My Requests", "All Requests", "Team Tasks", "Schedule"],
    Operations: ["Production", "Reviews", "Approvals"],
    Management: management,
  },
};

export function sectionHref(label: string) {
  return `#odcs-${label.toLowerCase().replaceAll(" ", "-")}`;
}

export function getWorkspaceRole(role: NavigationRole): Role | undefined {
  if (role === "supervisor" || role === "manager") return "client";
  if (role === "client" || role === "design" || role === "video") return role;
}

export function getSectionTab(role: NavigationRole, section: string) {
  if (section === "My Requests") return "requests";
  if (section === "Drafts") return "draft";
  if (role === "design" && section === "Brief Review") return "pending";
  if (role === "design" && section === "Queue") return "queued";
}
