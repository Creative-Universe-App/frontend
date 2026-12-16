"use client";

import { useRef, useState, type ComponentRef } from "react";
import type { ActionButton } from "@react-spectrum/s2/ActionButton";
import { useMobileViewport } from "@/hooks/useMobileViewport";
import type { AppSideNavState, MinimizedStyle, StateControl } from "./appSideNav.types";

export function useAppSideNavState(
  stateControl: StateControl = "panel",
  minimizedStyle: MinimizedStyle = "partial",
): AppSideNavState {
  const isMobile = useMobileViewport();
  const triggerRef = useRef<ComponentRef<typeof ActionButton>>(null);
  const [isCollapsed, onCollapsedChange] = useState(false);
  const [mobileOpen, onMobileOpenChange] = useState(false);

  if (!isMobile && mobileOpen) {
    onMobileOpenChange(false);
  }

  return {
    stateControl: isMobile || (minimizedStyle === "full" && stateControl !== "none") ? "hamburger" : stateControl,
    minimizedStyle,
    triggerRef,
    isMobile,
    mobileOpen,
    onMobileOpenChange,
    isCollapsed,
    onCollapsedChange,
  };
}
