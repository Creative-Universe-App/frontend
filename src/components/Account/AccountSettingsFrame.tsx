"use client";

import { useSearchParams } from "next/navigation";
import User from "@react-spectrum/s2/icons/User";
import SettingsIcon from "@react-spectrum/s2/icons/Settings";
import Lock from "@react-spectrum/s2/icons/Lock";
import { NavigationItem } from "@/components/AppSideNav";
import { Layout } from "@/components/Layout";
import Settings from "./Settings";

export default function AccountSettingsFrame() {
  const requestedSection = useSearchParams().get("section");
  const section = requestedSection === "security" || requestedSection === "preferences" ? requestedSection : "profile";
  const selectedRoute = `/account/settings?section=${section}`;

  return (
    <Layout key={section} variant="header-side" contentLayout="single" contentBackground="layer-1" sideNav={{
      label: "Account navigation",
      stateControl: "hamburger",
      selectedRoute,
      children: <>
        <NavigationItem id="profile" href="/account/settings?section=profile" icon={<User />} label="Profile" />
        <NavigationItem id="security" href="/account/settings?section=security" icon={<Lock />} label="Security" />
        <NavigationItem id="preferences" href="/account/settings?section=preferences" icon={<SettingsIcon />} label="Preferences" />
      </>,
    }}>
      <div lang="en" className="w-full px-4 md:px-6">
        <Settings section={section} />
      </div>
    </Layout>
  );
}
