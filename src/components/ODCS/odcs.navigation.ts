import Camera from "@react-spectrum/s2/icons/Camera";
import ChartBarVert from "@react-spectrum/s2/icons/ChartBarVert";
import Checkmark from "@react-spectrum/s2/icons/Checkmark";
import Edit from "@react-spectrum/s2/icons/Edit";
import File from "@react-spectrum/s2/icons/File";
import FileText from "@react-spectrum/s2/icons/FileText";
import Filmstrip from "@react-spectrum/s2/icons/Filmstrip";
import Folder from "@react-spectrum/s2/icons/Folder";
import History from "@react-spectrum/s2/icons/History";
import Image from "@react-spectrum/s2/icons/Image";
import ListBulleted from "@react-spectrum/s2/icons/ListBulleted";
import ReviewLink from "@react-spectrum/s2/icons/ReviewLink";
import Settings from "@react-spectrum/s2/icons/Settings";
import UserGroup from "@react-spectrum/s2/icons/UserGroup";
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

export const sectionIcons = {
  Overview: File,
  "My Requests": FileText,
  Drafts: File,
  "My Tasks": ListBulleted,
  Schedule: History,
  "Brief Review": ReviewLink,
  Queue: ListBulleted,
  Revisions: Edit,
  Shooting: Camera,
  Editing: Filmstrip,
  Scripting: FileText,
  Timeline: History,
  Storyboard: Image,
  "Team Tasks": UserGroup,
  Reviews: ReviewLink,
  Approvals: Checkmark,
  Reports: ChartBarVert,
  Settings,
  "All Requests": Folder,
  Production: Filmstrip,
};

export type Section = keyof typeof sectionIcons;
const workspace: Section[] = ["Overview", "My Tasks", "Schedule"];
const management: Section[] = ["Reports", "Settings"];

export const navigation: Record<NavigationRole, Record<string, Section[]>> = {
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
