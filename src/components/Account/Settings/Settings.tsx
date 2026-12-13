"use client";

import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import { PageHeader } from "@/components/PageHeader";
import { getSettingsSection, type SettingsSectionId } from "./settings.config";

const layout = "flex flex-col gap-6 md:gap-8";

export default function Settings({ section }: { section: SettingsSectionId }) {
  const { role } = usePrototypeAccount();
  const { label, Component, resetOnRoleChange } = getSettingsSection(section);

  return (
    <div className={layout}>
      <PageHeader title={label} lang="en" />
      <Component key={resetOnRoleChange ? role : undefined} />
    </div>
  );
}
