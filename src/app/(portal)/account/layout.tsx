"use client";

import { Suspense, useEffect, type ReactNode } from "react";
import { RouterProvider } from "react-aria-components";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { navigateWithinAccount } from "@/components/Account/accountNavigation";
import { NavigationItem } from "@/components/AppSideNav";
import { Layout } from "@/components/Layout";
import { SettingsFrameLoading } from "@/components/Account/Settings/SettingsFrame";
import { getSettingsSection, getSettingsSectionHref, settingsSections } from "@/components/Account/Settings/settings.config";
import { profileFrame, settingsFrame } from "../frameConfig";

function AccountSettingsFrame({ children }: { children: ReactNode }) {
  const section = getSettingsSection(useSearchParams().get("section")).id;
  return <SettingsLayout section={section}>{children}</SettingsLayout>;
}

function SettingsLayout({ children, section }: { children: ReactNode; section: ReturnType<typeof getSettingsSection>["id"] }) {
  return (
    <Layout
      contentLayout="single"
      variant={settingsFrame.variant}
      contentBackground="layer-1"
      containMobileOverscroll
      sideNav={{
        label: "Account navigation",
        ...settingsFrame.sideNav,
        selectedRoute: getSettingsSectionHref(section),
        children: settingsSections.map(({ id, label, Icon }) => (
          <NavigationItem key={id} id={id} href={getSettingsSectionHref(id)} icon={<Icon />} label={label} />
        )),
      }}
    >
      {children}
    </Layout>
  );
}

export default function AccountRouteLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const settings = usePathname() === "/account/settings";

  useEffect(() => {
    document.title = settings ? "Settings | Creative Universe" : "My Profile | Creative Universe";
  }, [settings]);

  return (
    <RouterProvider navigate={(href, options) => {
      if (!navigateWithinAccount(href)) router.push(href, options);
    }}>
      {settings ? (
        <Suspense fallback={<SettingsLayout section="profile"><SettingsFrameLoading /></SettingsLayout>}>
          <AccountSettingsFrame>{children}</AccountSettingsFrame>
        </Suspense>
      ) : (
        <Layout variant={profileFrame.variant} contentLayout="single">{children}</Layout>
      )}
    </RouterProvider>
  );
}
