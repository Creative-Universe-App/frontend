import type { Metadata } from "next";
import { Dashboard } from "@/components/Dashboard";
export const metadata: Metadata = { title: "Management dashboard | Creative Universe" };
export default function Page() { return <Dashboard kind="management" />; }
