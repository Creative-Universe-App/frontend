import type { Metadata } from "next";
import { Layout } from "@/components/Layout";
import { NavigationItem, SideNavSectionDivider } from "@/components/AppSideNav";
import { SideNavSection } from "@react-spectrum/s2/SideNav";
import Apps from "@react-spectrum/s2/icons/Apps";
import File from "@react-spectrum/s2/icons/File";

export const metadata: Metadata = { title: "Explorer | Creative Universe" };

export default function Page() {
  return (
    <Layout
      variant="header-side"
      contentLayout="single"
      sideNav={{
        label: "Explorer navigation",
        children: (
          <>
            <NavigationItem id="component" icon={<Apps />} label="Component" />
            <NavigationItem id="route" icon={<File />} label="Route" />
            <SideNavSection>
              <SideNavSectionDivider label="Library" />
            </SideNavSection>
          </>
        ),
      }}
    >
      {null}
    </Layout>
  );
}
