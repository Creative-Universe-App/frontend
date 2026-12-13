"use client";

import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import ProfileSettings from "./ProfileSettings";
import SecuritySettings from "./SecuritySettings";
import PreferencesSettings from "./PreferencesSettings";
import { PageHeader } from "@/components/PageHeader";

export default function AccountSettings({ section }: { section: "profile" | "security" | "preferences" }) {
  const { role } = usePrototypeAccount();

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <PageHeader title={section === "profile" ? "Profile" : section === "security" ? "Security" : "Preferences"} lang="en" />

      {section === "profile" && <ProfileSettings key={role} />}
      {section === "security" && <SecuritySettings key={role} />}
      {section === "preferences" && <PreferencesSettings />}
    </div>
  );
}
