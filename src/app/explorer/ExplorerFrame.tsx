"use client";

import { useSearchParams } from "next/navigation";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { NavigationItem, SideNavSectionDivider } from "@/components/AppSideNav";
import { SideNav, SideNavSection } from "@react-spectrum/s2/SideNavPanel";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { Breadcrumbs, Breadcrumb } from "@react-spectrum/s2/Breadcrumbs";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Apps from "@react-spectrum/s2/icons/Apps";
import File from "@react-spectrum/s2/icons/File";
import Folder from "@react-spectrum/s2/icons/Folder";
import MetricCards from "./MetricCards";
import ComponentInventory from "./ComponentInventory";
import css from "./Explorer.module.css";

const views = {
  component: "/explorer?view=component",
  route: "/explorer?view=route",
} as const;

const categories = ["Foundation", "Shared", "Navigation", "Features"] as const;

export default function ExplorerFrame() {
  const searchParams = useSearchParams();
  const view = searchParams.get("view") === "route" ? "route" : "component";

  return (
    <Layout
      variant="header-side"
      contentLayout="single"
      sideNav={{
        label: "Explorer library",
        topContent: (
          <div className="flex min-w-0 flex-col gap-2">
            <SideNav aria-label="Explorer navigation" selectedRoute={views[view]} styles={style({ width: "full" })}>
              <NavigationItem id="component" href={views.component} icon={<Apps />} label="Component" />
              <NavigationItem id="route" href={views.route} icon={<File />} label="Route" />
              <SideNavSection>
                <SideNavSectionDivider label="Library" />
              </SideNavSection>
            </SideNav>
            <div className={css.search}>
              <SearchField aria-label="Search library" placeholder="Search..." styles={style({ width: "full" })} />
            </div>
          </div>
        ),
        children: view === "component" ? (
          <>
            <NavigationItem id="foundation" icon={<Folder />} label="Foundation" />
            <NavigationItem id="shared" icon={<Folder />} label="Shared" />
            <NavigationItem id="navigation" icon={<Folder />} label="Navigation" />
            <NavigationItem id="features" icon={<Folder />} label="Features" />
          </>
        ) : (
          <NavigationItem id="login" icon={<File />} label="/login" />
        ),
      }}
    >
      {view === "component" && (
        <div className="flex w-full flex-col gap-6 px-4 pt-4 md:px-6">
          <PageHeader
            title="Components"
            breadcrumb={
              <Breadcrumbs aria-label="Breadcrumb">
                <Breadcrumb href="/explorer">Explorer</Breadcrumb>
                <Breadcrumb>Component</Breadcrumb>
              </Breadcrumbs>
            }
          />
          <MetricCards items={categories.map(label => ({ label, value: 0, icon: <Folder /> }))} />
          <ComponentInventory items={[]} />
        </div>
      )}
    </Layout>
  );
}
