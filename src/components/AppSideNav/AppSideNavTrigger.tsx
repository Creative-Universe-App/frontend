"use client";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import MenuHamburger from "@react-spectrum/s2/icons/MenuHamburger";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { AppSideNavState } from "./appSideNav.types";
import styles from "./AppSideNav.module.css";

// The navbar starts at 8px and the inset rail centers 32px from the edge.
const insetRailTriggerWidth = style({ width: 48 });

interface AppSideNavTriggerProps {
  state: AppSideNavState;
  alignWithInsetRail?: boolean;
}

export default function AppSideNavTrigger({ state, alignWithInsetRail = false }: AppSideNavTriggerProps) {
  const { stateControl, isMobile, mobileOpen, isCollapsed, minimizedStyle, triggerRef, onMobileOpenChange, onCollapsedChange } = state;
  if (stateControl !== "hamburger") return null;

  const expanded = isMobile ? mobileOpen : !isCollapsed;
  const label = isMobile
    ? (expanded ? "Close side navigation" : "Open side navigation")
    : minimizedStyle === "full"
      ? (expanded ? "Hide side navigation" : "Show side navigation")
      : (expanded ? "Hide menu labels" : "Show menu labels");

  return (
    <span className={[styles.triggerIcon, isMobile && styles.mobileTriggerIcon].filter(Boolean).join(" ")}>
    <ActionButton
      ref={triggerRef}
      isQuiet
      styles={alignWithInsetRail && !isMobile && minimizedStyle === "partial" ? insetRailTriggerWidth : undefined}
      aria-label={label}
      aria-expanded={expanded}
      aria-haspopup={isMobile ? "dialog" : undefined}
      onPress={() => {
        if (isMobile) onMobileOpenChange(!mobileOpen);
        else onCollapsedChange(!isCollapsed);
      }}
    >
      <MenuHamburger />
    </ActionButton>
    </span>
  );
}
