import type { Metadata } from "next";
import ODCSDesignPreview from "@/components/ODCSDesign/ODCSDesignPreview";

export const metadata: Metadata = {
  title: "ODCS Design · Pratinjau",
};

export default function ODCSDesignPlaygroundPage() {
  return <ODCSDesignPreview />;
}
