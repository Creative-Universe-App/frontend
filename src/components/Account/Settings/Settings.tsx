"use client";

import { useAccountData } from "../AccountData";
import { getSettingsSection, type SettingsSectionId } from "./settings.config";

export default function Settings({ section }: { section: SettingsSectionId }) {
  const { profile } = useAccountData();
  const { Component, resetOnRoleChange } = getSettingsSection(section);

  return <Component key={resetOnRoleChange ? profile.role : undefined} />;
}
