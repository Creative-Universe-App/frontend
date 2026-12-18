"use client";

import { Suspense, type ReactNode } from "react";
import { RouterProvider } from "react-aria-components";
import { useRouter, useSearchParams, useSelectedLayoutSegment } from "next/navigation";
import { NavigationItem } from "@/components/AppSideNav";
import { Layout } from "@/components/Layout";
import { getSettingsSection, getSettingsSectionHref, settingsSections } from "@/components/Account/Settings/settings.config";

function AccountSettingsFrame({ children }: { children: ReactNode }) {
  const router = useRouter();
  const section = getSettingsSection(useSearchParams().get("section")).id;

  return (
    <RouterProvider navigate={(href, options) => {
      if (settingsSections.some(item => getSettingsSectionHref(item.id) === href)) {
        if (location.pathname + location.search !== href) window.history.pushState(null, "", href);
        return;
      }
      router.push(href, options);
    }}>
      <Layout
        contentLayout="single"
        variant="header-side"
        contentBackground="layer-1"
        sideNav={{
          label: "Account navigation",
          stateControl: "hamburger",
          selectedRoute: getSettingsSectionHref(section),
          children: settingsSections.map(({ id, label, Icon }) => (
            <NavigationItem key={id} id={id} href={getSettingsSectionHref(id)} icon={<Icon />} label={label} />
          )),
        }}
      >
        {children}
      </Layout>
    </RouterProvider>
  );
}

export default function AccountRouteLayout({ children }: { children: ReactNode }) {
  const segment = useSelectedLayoutSegment();
  if (segment === "settings") {
    return <Suspense fallback={null}><AccountSettingsFrame>{children}</AccountSettingsFrame></Suspense>;
  }
  return <Layout variant="header-only" contentLayout="single">{children}</Layout>;
}
