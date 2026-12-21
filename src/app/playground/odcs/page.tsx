import type { Metadata } from "next";
import ODCSPreview from "@/components/ODCS/ODCSPreview";

export const metadata: Metadata = {
  title: "ODCS · Pratinjau",
};

export default function ODCSPlaygroundPage() {
  return <ODCSPreview />;
}
