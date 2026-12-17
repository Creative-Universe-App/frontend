import type { Metadata } from "next";
import { Suspense } from "react";
import { SettingsFrame } from "@/components/Account";

export const metadata: Metadata = { title: "Settings | Creative Universe" };

export default function Page() {
  return (
    <Suspense fallback={null}><SettingsFrame /></Suspense>
  );
}
