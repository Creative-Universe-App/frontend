"use client";

import { useSearchParams } from "next/navigation";
import AccountData from "../AccountData";
import Settings from "./Settings";
import { getSettingsSection } from "./settings.config";

const content = "w-full px-4 md:px-6";

export default function SettingsFrame() {
  const requestedSection = useSearchParams().get("section");
  const { id: section } = getSettingsSection(requestedSection);
  return (
    <div lang="en" className={content}>
      <AccountData key={section} section={section}><Settings section={section} /></AccountData>
    </div>
  );
}
