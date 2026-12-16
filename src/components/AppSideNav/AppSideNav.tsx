"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SideNav, SideNavPanel } from "@react-spectrum/s2/SideNavPanel";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { AppSideNavProps } from "./appSideNav.types";
import SideNavOverlay from "./SideNavOverlay";
import ResizeHandle from "./ResizeHandle";
import css from "./AppSideNav.module.css";
import itemCss from "./SidebarItem.module.css";
import { sidebarGeometry } from "./appSideNav.styles";
import { RailVariantContext } from "./RailVariantContext";

const mobilePanel = style({ width: "full" });
const desktopSurface = style({
  backgroundColor: { surface: { header: "layer-2", independent: "layer-1" } },
});
const insetDesktopSurface = style({
  backgroundColor: { surface: { header: "layer-1", independent: "layer-2" } },
});

export default function AppSideNav({
  label,
  mode = "sidebar",
  railVariant = "icon-only",
  debugGuides = false,
  children,
  topContent,
  endContent,
  selectedRoute,
  defaultExpandedKeys,
  styles,
  surface,
  inset,
  state,
  width,
  minWidth = 160,
  maxWidth = 400,
  isResizable = false,
  dragToMinimize = false,
}: AppSideNavProps) {
  const desktopRef = useRef<HTMLDivElement>(null);
  const [resizedWidth, setResizedWidth] = useState<number | null>(null);
  const minimum = Math.max(160, Number.isFinite(minWidth) ? minWidth : 160);
  const maximum = Math.max(minimum, Number.isFinite(maxWidth) ? maxWidth : 400);
  const clampWidth = (value: number) => Math.min(maximum, Math.max(minimum, value));
  const initialWidth = width !== undefined && Number.isFinite(width) ? width : undefined;
  const expandedWidth = resizedWidth ?? initialWidth ?? (isResizable ? 240 : undefined);
  const currentWidth = expandedWidth === undefined ? undefined : clampWidth(expandedWidth);
  const fixedRail = mode === "fixed" && !state.isMobile;
  const canCollapse = state.stateControl !== "none";
  const collapsed = fixedRail || (canCollapse && state.isCollapsed);
  const full = !fixedRail && !state.isMobile && canCollapse && state.minimizedStyle === "full";
  const hidePanelControl = fixedRail || (!state.isMobile && state.stateControl !== "panel");
  const canResize = !state.isMobile && !collapsed && isResizable && maximum > minimum;
  function minimizeFromDrag(previousWidth: number) {
    // Move focus off the handle before minimizing removes it.
    if (hidePanelControl) {
      state.triggerRef.current?.focus();
    } else {
      // Spectrum 2 v1.9.0 renders its native control in the panel footer.
      desktopRef.current?.querySelector<HTMLButtonElement>(`.${css.sized} > div:last-child button`)?.focus({ preventScroll: true });
    }
    setResizedWidth(clampWidth(previousWidth));
    state.onCollapsedChange(true);
  }

  const panelClass = [
    itemCss.geometry,
    topContent && css.hasTopContent,
    state.isMobile && itemCss.mobile,
    sidebarGeometry({ isCollapsed: !state.isMobile && !full && collapsed }),
    hidePanelControl && css.externalControl,
    !state.isMobile && css.sized,
    !state.isMobile && currentWidth !== undefined && css.fixedWidth,
    endContent && css.hasEndSection,
  ].filter(Boolean).join(" ");
  const panel = (
    <SideNavPanel
      styles={state.isMobile ? mobilePanel : styles}
      isCollapsed={state.isMobile || full ? false : collapsed}
      onCollapsedChange={collapsed => {
        if (state.isMobile) {
          if (collapsed) state.onMobileOpenChange(false);
        } else if (canCollapse) {
          state.onCollapsedChange(collapsed);
        }
      }}
      UNSAFE_className={panelClass ? `${panelClass} ` : undefined}
    >
      {fixedRail && topContent ? <div className={css.fixedRailAction} data-fixed-rail-action="">{topContent}</div> : topContent}
      <RailVariantContext.Provider value={fixedRail ? railVariant : undefined}>
      <SideNav<object>
        aria-label={label}
        selectedRoute={selectedRoute}
        defaultExpandedKeys={defaultExpandedKeys}
      >
        {endContent ? <>{children as ReactNode}{endContent}</> : children ?? <></>}
      </SideNav>
      </RailVariantContext.Provider>
    </SideNavPanel>
  );

  if (state.isMobile) {
    return (
      <SideNavOverlay
        label={label}
        isOpen={state.mobileOpen}
        onOpenChange={state.onMobileOpenChange}
        surface={surface}
        inset={inset}
        debugGuides={debugGuides}
      >
        {panel}
      </SideNavOverlay>
    );
  }

  const dimensions = {
    "--app-sidenav-min": `${minimum}px`,
    "--app-sidenav-max": `${maximum}px`,
    "--app-sidenav-width": currentWidth === undefined ? undefined : `${currentWidth}px`,
  } as CSSProperties;

  return (
    <div
      ref={desktopRef}
      data-app-side-nav=""
      data-panel-collapsed={collapsed ? "" : undefined}
      data-fixed-rail-variant={fixedRail ? railVariant : undefined}
      className={[css.desktop, (inset || fixedRail) && css.inset, fixedRail && css.fixedRail, debugGuides && css.debugGuides, surface && (inset ? insetDesktopSurface({ surface }) : desktopSurface({ surface }))].filter(Boolean).join(" ")}
      style={dimensions}
      hidden={full && state.isCollapsed}
    >
      {panel}
      {canResize && currentWidth !== undefined && (
        <ResizeHandle
          width={currentWidth}
          minWidth={minimum}
          maxWidth={maximum}
          onResize={value => setResizedWidth(clampWidth(value))}
          onMinimize={canCollapse && dragToMinimize ? minimizeFromDrag : undefined}
        />
      )}
    </div>
  );
}
