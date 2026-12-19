"use client";

import { useSearchParams } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import AccountData from "../AccountData";
import Settings from "./Settings";
import SettingsSkeleton from "./SettingsSkeleton";
import { getSettingsSection } from "./settings.config";

const content = "flex w-full min-w-0 flex-col gap-6 px-4 pb-[max(24px,env(safe-area-inset-bottom))] md:gap-8 md:px-6 md:pb-0";

export function SettingsFrameLoading() {
  return (
    <div lang="en" className={content}>
      <PageHeader title="Profile" lang="en" />
      <SettingsSkeleton section="profile" />
    </div>
  );
}

export default function SettingsFrame() {
  const requestedSection = useSearchParams().get("section");
  const { id: section, label } = getSettingsSection(requestedSection);
  return (
    <div lang="en" className={content}>
      <PageHeader title={label} lang="en" />
      <AccountData section={section} loadingFallback={<SettingsSkeleton section={section} />}>
        <Settings section={section} />
      </AccountData>
    </div>
  );
}
