"use client";

import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import Profile from "./Profile";
import Security from "./Security";
import Preferences from "./Preferences";
import { PageHeader } from "@/components/PageHeader";

export default function Settings({ section }: { section: "profile" | "security" | "preferences" }) {
  const { role } = usePrototypeAccount();

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <PageHeader title={section === "profile" ? "Profile" : section === "security" ? "Security" : "Preferences"} lang="en" />

      {section === "profile" && <Profile key={role} />}
      {section === "security" && <Security key={role} />}
      {section === "preferences" && <Preferences />}
    </div>
  );
}
