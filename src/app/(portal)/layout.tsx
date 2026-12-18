"use client";

import { PortalAccountProvider } from "@/components/Account/AccountData";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SharedAppShell, type SharedFrameConfig } from "@/components/Layout/AppShell";

const initialFrames: Partial<Record<string, SharedFrameConfig>> = {
  "/account": { variant: "header-only" },
  "/account/settings": { variant: "header-side", sideNav: { stateControl: "hamburger" } },
};

export default function PortalLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <PortalAccountProvider>
      <SharedAppShell initialFrame={initialFrames[pathname]}>{children}</SharedAppShell>
    </PortalAccountProvider>
  );
}
