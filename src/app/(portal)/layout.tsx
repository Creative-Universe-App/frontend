"use client";

import { PortalAccountProvider } from "@/components/Account/AccountData";
import { useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { usePathname } from "next/navigation";
import { PortalNotificationsProvider } from "@/components/Notifications/notifications.state";
import { PortalMessagesProvider } from "@/components/Messages/PortalMessagesProvider";
import { SharedAppShell } from "@/components/Layout/AppShell";
import { portalSessionChangeKey, readBootstrappedSessionChange } from "@/lib/portalBootstrap";
import { readPortalSessionChange } from "@/lib/portalSession";
import { getPortalFrame } from "./frameConfig";

export default function PortalLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [invalidated, setInvalidated] = useState(false);

  useEffect(() => {
    const bootstrappedSession = readBootstrappedSessionChange();
    const initialSession = bootstrappedSession === undefined ? readPortalSessionChange() : bootstrappedSession;
    let disposed = false;
    function revalidate() {
      if (disposed || readPortalSessionChange() === initialSession) return;
      disposed = true;
      // Unmount the old identity and in-flight reads before loading the current session.
      flushSync(() => setInvalidated(true));
      window.location.reload();
    }
    function onStorage(event: StorageEvent) {
      if (event.key === portalSessionChangeKey) revalidate();
    }
    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) revalidate();
    }
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", onPageShow);
    queueMicrotask(revalidate);
    return () => {
      disposed = true;
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  if (invalidated) return null;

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
