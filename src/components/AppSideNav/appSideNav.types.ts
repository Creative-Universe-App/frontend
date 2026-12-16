import type { ComponentProps, ComponentRef, ReactNode, RefObject } from "react";
import type { ActionButton } from "@react-spectrum/s2/ActionButton";
import type { SideNavPanel, SideNavProps } from "@react-spectrum/s2/SideNavPanel";
import type { RailItemVariant } from "./RailItem";

export type StateControl = "panel" | "hamburger" | "none";
export type MinimizedStyle = "partial" | "full";
export type SideNavSurface = "header" | "independent";

export interface AppSideNavState {
  stateControl: StateControl;
  triggerRef: RefObject<ComponentRef<typeof ActionButton> | null>;
  minimizedStyle: MinimizedStyle;
  isMobile: boolean;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
  isCollapsed: boolean;
  onCollapsedChange: (isCollapsed: boolean) => void;
}

export interface AppSideNavProps {
  /** Fixed rail is a desktop-only, non-expandable navigation presentation. */
  mode?: "sidebar" | "fixed";
  railVariant?: RailItemVariant;
  /** Show temporary geometry guides for component inspection. */
  debugGuides?: boolean;
  state: AppSideNavState;
  label: string;
  children?: SideNavProps<object>["children"];
  /** Optional content above the navigation, such as a create action. */
  topContent?: ReactNode;
  /** Optional secondary SideNav section displayed at the end of the navigation. */
  endContent?: ReactNode;
  selectedRoute?: SideNavProps<object>["selectedRoute"];
  defaultExpandedKeys?: SideNavProps<object>["defaultExpandedKeys"];
  styles?: ComponentProps<typeof SideNavPanel>["styles"];
  /** Match the Navbar surface or give the navigation its own surface. */
  surface?: SideNavSurface;
  /** Inset the native panel within the App Frame sidebar surface. */
  inset?: boolean;
  /** Initial expanded desktop width in pixels. Omit for native sizing when not resizable. */
  width?: number;
  minWidth?: number;
  maxWidth?: number;
  isResizable?: boolean;
  /** Minimize when an inward desktop drag is released at the minimum width. */
  dragToMinimize?: boolean;
}
