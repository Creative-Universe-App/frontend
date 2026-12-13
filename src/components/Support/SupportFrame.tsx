"use client";

import HelpCircle from "@react-spectrum/s2/icons/HelpCircle";
import { NavigationItem } from "@/components/AppSideNav";
import { Layout } from "@/components/Layout";
import Support from "./Support";
import { useSupport } from "./useSupport";

const content = "w-full px-4 pb-12 pt-6 md:px-6 md:pb-16";

export default function SupportFrame() {
  const support = useSupport();

  return (
    <Layout key={support.view} variant="header-side" contentLayout="single" contentBackground="layer-1" sideNav={{
      label: "Navigasi bantuan",
      stateControl: "hamburger",
      selectedRoute: "/support",
      children: <NavigationItem id="help" icon={<HelpCircle />} label="Panduan" href="/support" />,
    }}>
      <div lang="id" className={content}>
        <Support {...support} />
      </div>
    </Layout>
  );
}
