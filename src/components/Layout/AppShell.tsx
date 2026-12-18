"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AppSideNavTrigger, useAppSideNavState, type AppSideNavProps } from "@/components/AppSideNav";
import Navbar from "@/components/Navbar";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface FrameOptions {
  navigationTrigger?: ReactNode;
  className?: string;
  hideNavbar?: boolean;
  hideNavbarOnMobile?: boolean;
}

type AppShellProps = FrameOptions & { children: ReactNode };
const AppFrameContext = createContext<((options: FrameOptions) => () => void) | null>(null);
export const SharedSideNavContext = createContext<AppSideNavProps["state"] | null>(null);

export function AppShell({ children, className, navigationTrigger, hideNavbar, hideNavbarOnMobile }: AppShellProps) {
  const registerFrame = useContext(AppFrameContext);
  useLayoutEffect(() => registerFrame?.({ className, navigationTrigger, hideNavbar, hideNavbarOnMobile }),
    [registerFrame, className, navigationTrigger, hideNavbar, hideNavbarOnMobile]);

  if (registerFrame) return children;
  return (
    <Shell className={className} navigationTrigger={navigationTrigger} hideNavbar={hideNavbar} hideNavbarOnMobile={hideNavbarOnMobile}>
      {children}
    </Shell>
  );
}

export function SharedAppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { sessionStatus } = usePrototypeRole();
  const settings = pathname === "/account/settings";
  const showInitialNavbar = pathname === "/account" || settings;
  const settingsSideNav = useAppSideNavState("hamburger");
  const [frame, setFrame] = useState<FrameOptions | null>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const registerFrame = useCallback((options: FrameOptions) => {
    setFrame(options);
    setHasFrame(true);
    return () => setFrame(current => current === options ? null : current);
  }, []);

  return (
    <AppFrameContext.Provider value={registerFrame}>
      <SharedSideNavContext.Provider value={settings ? settingsSideNav : null}>
        <Shell
          {...frame}
          navigationTrigger={settings ? <AppSideNavTrigger state={settingsSideNav} alignWithInsetRail /> : frame?.navigationTrigger}
          hideNavbar={!hasFrame && !showInitialNavbar}
          concealNavbar={frame ? frame.hideNavbar : !showInitialNavbar && sessionStatus !== "authenticated"}
          persistent
        >
          {children}
        </Shell>
      </SharedSideNavContext.Provider>
    </AppFrameContext.Provider>
  );
}

function Shell({
  children,
  navigationTrigger,
  className = "",
  hideNavbar = false,
  hideNavbarOnMobile = false,
  concealNavbar = false,
  persistent = false,
}: AppShellProps & { concealNavbar?: boolean; persistent?: boolean }) {
  return (
    <div className={`flex min-h-dvh flex-1 flex-col ${className} ${style({ backgroundColor: "base" })}`}>
      {!hideNavbar && (
        <Navbar
          navigationTrigger={navigationTrigger}
          className={concealNavbar ? "hidden!" : hideNavbarOnMobile ? "hidden md:block" : undefined}
          persistent={persistent}
        />
      )}
      {children}
    </div>
  );
}
