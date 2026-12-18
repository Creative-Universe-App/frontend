"use client";

import { PortalAccountProvider } from "@/components/Account/AccountData";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SharedAppShell } from "@/components/Layout/AppShell";
import { getPortalFrame } from "./frameConfig";

export default function PortalLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <PortalAccountProvider>
      <SharedAppShell initialFrame={getPortalFrame(pathname)}>{children}</SharedAppShell>
    </PortalAccountProvider>
  );
}
