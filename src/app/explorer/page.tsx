import type { Metadata } from "next";
import { Suspense } from "react";
import ExplorerFrame from "./ExplorerFrame";

export const metadata: Metadata = { title: "Explorer | Creative Universe" };

export default function Page() {
  return (
    <Suspense fallback={null}><ExplorerFrame /></Suspense>
  );
}
