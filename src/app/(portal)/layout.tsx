import type { ReactNode } from "react";
import { SharedAppShell } from "@/components/Layout/AppShell";

export default function PortalLayout({ children }: { children: ReactNode }) {
  return <SharedAppShell>{children}</SharedAppShell>;
}
