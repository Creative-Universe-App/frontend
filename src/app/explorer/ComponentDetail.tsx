import type { ReactNode } from "react";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { Tabs, TabList, Tab, TabPanel } from "@react-spectrum/s2/Tabs";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const tabs = [
  { id: "composition", label: "Composition" },
  { id: "public-api", label: "Public API" },
  { id: "dependencies", label: "Dependencies" },
  { id: "used-by", label: "Used by" },
  { id: "used-in-routes", label: "Used in Routes" },
] as const;

type TabId = (typeof tabs)[number]["id"];

interface ComponentDetailProps {
  title: string;
  description: string;
  breadcrumb: ReactNode;
  preview?: ReactNode;
  tabContent?: Partial<Record<TabId, ReactNode>>;
}

const previewSurface = style({
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: "gray-200",
  borderRadius: "lg",
  backgroundColor: "base",
});

export default function ComponentDetail({ title, description, breadcrumb, preview, tabContent }: ComponentDetailProps) {
  return (
    <>
      <PageHeader title={title} subtitle={description} breadcrumb={breadcrumb} />
      <section aria-labelledby="component-preview-heading" className="flex min-w-0 flex-col gap-3">
        <SectionHeader title="Preview" headingId="component-preview-heading" />
        <div className={`flex min-h-40 min-w-0 items-center justify-center p-4 ${previewSurface}`}>
          {preview}
        </div>
      </section>
      <Tabs aria-label="Component documentation" defaultSelectedKey="composition" styles={style({ width: "full", maxWidth: "full", minWidth: 0 })}>
        <div className="min-w-0 overflow-x-auto">
          <TabList>
            {tabs.map(tab => <Tab key={tab.id} id={tab.id}>{tab.label}</Tab>)}
          </TabList>
        </div>
        {tabs.map(tab => (
          <TabPanel key={tab.id} id={tab.id}>
            <div className="min-h-32 w-full min-w-0 max-w-full pt-4">{tabContent?.[tab.id]}</div>
          </TabPanel>
        ))}
      </Tabs>
    </>
  );
}
