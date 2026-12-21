import type { Metadata } from "next";
import ODCSWorkspace from "@/components/ODCS/ODCSWorkspace";

export const metadata: Metadata = { title: "ODCS" };

export default function ODCSPage() {
  return <ODCSWorkspace />;
}
