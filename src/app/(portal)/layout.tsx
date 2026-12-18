import { PortalAccountProvider } from "@/components/Account/AccountData";
import type { ReactNode } from "react";
import { SharedAppShell } from "@/components/Layout/AppShell";

export default function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <PortalAccountProvider>
      <SharedAppShell>{children}</SharedAppShell>
    </PortalAccountProvider>
  );
}
