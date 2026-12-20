"use client";

import { PortalAccountProvider } from "@/components/Account/AccountData";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { PortalNotificationsProvider } from "@/components/Notifications/notifications.state";
import { PortalMessagesProvider } from "@/components/Messages/PortalMessagesProvider";
import { SharedAppShell } from "@/components/Layout/AppShell";
import { getPortalFrame } from "./frameConfig";

export default function PortalLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <PortalAccountProvider>
      <PortalNotificationsProvider>
        <PortalMessagesProvider>
          <SharedAppShell initialFrame={getPortalFrame(pathname)}>{children}</SharedAppShell>
        </PortalMessagesProvider>
      </PortalNotificationsProvider>
    </PortalAccountProvider>
  );
}
