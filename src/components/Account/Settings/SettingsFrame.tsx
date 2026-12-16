"use client";

import { useSearchParams } from "next/navigation";
import { NavigationItem } from "@/components/AppSideNav";
import { Layout } from "@/components/Layout";
import AccountData from "../AccountData";
import Settings from "./Settings";
import { getSettingsSection, getSettingsSectionHref, settingsSections } from "./settings.config";

const content = "w-full px-4 md:px-6";

export default function SettingsFrame() {
  const requestedSection = useSearchParams().get("section");
  const { id: section } = getSettingsSection(requestedSection);
  const selectedRoute = getSettingsSectionHref(section);

  return (
    <Layout key={section} variant="header-side" contentLayout="single" contentBackground="layer-1" sideNav={{
      label: "Account navigation",
      stateControl: "hamburger",
      selectedRoute,
      children: <>
        {settingsSections.map(({ id, label, Icon }) => (
          <NavigationItem key={id} id={id} href={getSettingsSectionHref(id)} icon={<Icon />} label={label} />
        ))}
      </>,
    }}>
      <div lang="en" className={content}>
        <AccountData section={section}><Settings section={section} /></AccountData>
      </div>
    </Layout>
  );
}
