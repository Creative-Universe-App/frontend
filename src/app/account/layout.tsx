"use client";

import { Suspense, type ReactNode } from "react";
import { useSearchParams, useSelectedLayoutSegment } from "next/navigation";
import { NavigationItem } from "@/components/AppSideNav";
import { Layout } from "@/components/Layout";
import { getSettingsSection, getSettingsSectionHref, settingsSections } from "@/components/Account/Settings/settings.config";

function AccountFrame({ children }: { children: ReactNode }) {
  const segment = useSelectedLayoutSegment();
  const section = getSettingsSection(useSearchParams().get("section")).id;

  return (
    <Layout
      contentLayout="single"
      {...(segment === "settings" ? {
        variant: "header-side",
        contentBackground: "layer-1",
        sideNav: {
          label: "Account navigation",
          stateControl: "hamburger",
          selectedRoute: getSettingsSectionHref(section),
          children: settingsSections.map(({ id, label, Icon }) => (
            <NavigationItem key={id} id={id} href={getSettingsSectionHref(id)} icon={<Icon />} label={label} />
          )),
        },
      } as const : { variant: "header-only" } as const)}
    >
      {children}
    </Layout>
  );
}

export default function AccountRouteLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}><AccountFrame>{children}</AccountFrame></Suspense>;
}
