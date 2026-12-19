"use client";

import { useContext, useEffect, type ReactNode } from "react";
import AppSideNav, {
  AppSideNavTrigger,
  useAppSideNavState,
  type AppSideNavProps,
} from "@/components/AppSideNav";
import { AppShell, SharedSideNavContext, sidebarFrameClass } from "./AppShell";
import { ContentArea, type ContentAreaLayout } from "./ContentArea";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

type LayoutSideNavProps = Omit<AppSideNavProps, "state" | "label" | "inset">
  & Partial<Pick<AppSideNavProps, "label">>
  & Partial<Pick<AppSideNavProps["state"], "stateControl" | "minimizedStyle">>
  & { state?: never };

type LayoutProps = { children: ReactNode; contentLayout?: ContentAreaLayout; secondaryContent?: ReactNode; contentGuides?: boolean; contentBackground?: "base" | "layer-1"; containMobileOverscroll?: boolean } & (
  | { variant: "content-only" | "header-only"; sideNav?: never }
  | { variant: "header-side"; sideNav?: LayoutSideNavProps }
);

export function Layout({ variant, children, sideNav = {}, contentLayout, secondaryContent, contentGuides, contentBackground, containMobileOverscroll }: LayoutProps) {
  const hasNavbar = variant !== "content-only";
  const hasSideNav = variant === "header-side";
  const { stateControl, minimizedStyle, label = "App frame navigation", surface = "header", ...sideNavProps } = sideNav;
  const localSideNavState = useAppSideNavState(stateControl, minimizedStyle);
  const sharedSideNavState = useContext(SharedSideNavContext);
  const sideNavState = sharedSideNavState ?? localSideNavState;
  const closeMobileNavigation = sideNavState.onMobileOpenChange;
  const selectedRoute = sideNavProps.selectedRoute;
  useEffect(() => {
    closeMobileNavigation(false);
  }, [closeMobileNavigation, hasSideNav, selectedRoute]);
  useEffect(() => {
    if (!hasNavbar) return;
    function closeOnHashChange() { closeMobileNavigation(false); }
    function closeOnAnchor(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('[data-app-side-nav] a[href^="#"]')) {
        window.setTimeout(() => closeMobileNavigation(false), 0);
      }
    }
    window.addEventListener("hashchange", closeOnHashChange);
    window.addEventListener("click", closeOnAnchor, true);
    return () => { window.removeEventListener("hashchange", closeOnHashChange); window.removeEventListener("click", closeOnAnchor, true); };
  }, [closeMobileNavigation, hasNavbar]);
  const navigationTrigger = hasSideNav && !sharedSideNavState && sideNavState.stateControl === "hamburger"
    ? <AppSideNavTrigger state={sideNavState} alignWithInsetRail />
    : undefined;
  const content = contentLayout ? <ContentArea layout={contentLayout} secondaryContent={secondaryContent} debugGuides={contentGuides} edgeToEdge={!hasSideNav} background={contentBackground}>{children}</ContentArea> : children;

  return (
    <AppShell
      className={hasSideNav ? sidebarFrameClass : undefined}
      navigationTrigger={navigationTrigger}
      hideNavbar={!hasNavbar}
    >
      {hasSideNav ? (
        <div className={`flex min-h-0 flex-1 ${style({ backgroundColor: "layer-1" })}`}>
          <AppSideNav {...sideNavProps} label={label} state={sideNavState} surface={surface} inset />
          <div className={`min-h-0 min-w-0 flex-1 overflow-auto ${containMobileOverscroll ? "max-md:overscroll-y-none" : ""}`}>
            {content}
          </div>
        </div>
      ) : content}
    </AppShell>
  );
}
