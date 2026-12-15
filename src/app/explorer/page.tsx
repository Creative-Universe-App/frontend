import type { Metadata } from "next";
import { Layout } from "@/components/Layout";
import { NavigationItem, SideNavSectionDivider } from "@/components/AppSideNav";
import { SideNav, SideNavSection } from "@react-spectrum/s2/SideNavPanel";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Apps from "@react-spectrum/s2/icons/Apps";
import File from "@react-spectrum/s2/icons/File";
import Folder from "@react-spectrum/s2/icons/Folder";
import css from "./Explorer.module.css";

export const metadata: Metadata = { title: "Explorer | Creative Universe" };

export default function Page() {
  return (
    <Layout
      variant="header-side"
      contentLayout="single"
      sideNav={{
        label: "Explorer library",
        topContent: (
          <div className="flex min-w-0 flex-col gap-2">
            <SideNav aria-label="Explorer navigation" styles={style({ width: "full" })}>
              <NavigationItem id="component" icon={<Apps />} label="Component" />
              <NavigationItem id="route" icon={<File />} label="Route" />
              <SideNavSection>
                <SideNavSectionDivider label="Library" />
              </SideNavSection>
            </SideNav>
            <div className={css.search}>
              <SearchField aria-label="Search library" placeholder="Search..." styles={style({ width: "full" })} />
            </div>
          </div>
        ),
        children: (
          <>
            <NavigationItem id="foundation" icon={<Folder />} label="Foundation" />
            <NavigationItem id="shared" icon={<Folder />} label="Shared" />
            <NavigationItem id="navigation" icon={<Folder />} label="Navigation" />
            <NavigationItem id="features" icon={<Folder />} label="Features" />
          </>
        ),
      }}
    >
      {null}
    </Layout>
  );
}
