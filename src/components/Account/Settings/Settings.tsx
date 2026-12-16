"use client";

import { useAccountData } from "../AccountData";
import { PageHeader } from "@/components/PageHeader";
import { getSettingsSection, type SettingsSectionId } from "./settings.config";

const layout = "flex flex-col gap-6 md:gap-8";

export default function Settings({ section }: { section: SettingsSectionId }) {
  const { profile } = useAccountData();
  const { label, Component, resetOnRoleChange } = getSettingsSection(section);

  return (
    <div className={layout}>
      <PageHeader title={label} lang="en" />
      <Component key={resetOnRoleChange ? profile.role : undefined} />
    </div>
  );
}
