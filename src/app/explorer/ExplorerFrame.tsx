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
import ComponentDetail from "./ComponentDetail";
import LoginExplorerDetail from "./LoginExplorerDetail";
import LoginRouteDetail from "./LoginRouteDetail";
import { loginComponents } from "./login.data";
import CompositionTree from "./CompositionTree";
import { templateComposition, templateExpandedKeys, templateTables } from "./template.data";
import ExplorerTable from "./ExplorerTable";
import InventoryTable, { type InventoryEntry } from "./InventoryTable";
import css from "./Explorer.module.css";

const views = {
  component: "/explorer?view=component",
  route: "/explorer?view=route",
} as const;

const templateHref = "/explorer?view=component&item=template";

const categories = ["Foundation", "Shared", "Navigation", "Features"] as const;
const statuses = ["Organized", "In progress", "Needs improvement", "Not reviewed"] as const;
const componentHref = (id: string) => `/explorer?view=component&item=${id}`;
const loginRouteHref = "/explorer?view=route&item=login";
const componentEntries: readonly InventoryEntry[] = loginComponents.map(item => ({ id: item.id, name: item.name, classification: item.category }));
const routeEntries: readonly InventoryEntry[] = [{ id: "login", name: "/login", classification: "Organized" }];

export default function ExplorerFrame() {
  const searchParams = useSearchParams();
  const view = searchParams.get("view") === "route" ? "route" : "component";

  const isComponent = view === "component";
  const selectedItem = searchParams.get("item");
  const isTemplate = isComponent && selectedItem === "template";
  const selectedComponent = isComponent ? loginComponents.find(item => item.id === selectedItem) : undefined;
  const isLoginRoute = !isComponent && selectedItem === "login";
  const items = isComponent ? componentEntries : routeEntries;
  const labels = isComponent ? categories : statuses;
  const nameLabel = isComponent ? "Component" : "Route";
  const title = isComponent ? "Components" : "Routes";

  return (
    <Layout
      variant="header-side"
      contentLayout="single"
      sideNav={{
        label: "Explorer library",
        defaultExpandedKeys: isComponent ? ["foundation", "shared", "features"] : undefined,
        selectedRoute: isTemplate ? templateHref : selectedComponent ? componentHref(selectedComponent.id) : isLoginRoute ? loginRouteHref : undefined,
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
            {categories.map(category => {
              const entries = loginComponents.filter(item => item.category === category);
              return (
                <NavigationItem key={category} id={category.toLowerCase()} icon={<Folder />} label={category} hasChildItems={entries.length > 0}>
                  {entries.map(item => (
                    <NavigationItem key={item.id} id={item.id} href={componentHref(item.id)} icon={<File />} label={item.owner === item.name ? item.name : `${item.owner}/${item.name}`} />
                  ))}
                </NavigationItem>
              );
            })}
            <NavigationItem id="template" href={templateHref} icon={<File />} label="TemplateComponent" />
          </>
        ) : (
          <NavigationItem id="login" href={loginRouteHref} icon={<File />} label="/login" />
        ),
      }}
    >
        <div className="flex w-full min-w-0 max-w-full flex-col gap-6 px-4 pt-4 md:px-6">
          {isTemplate ? (
            <ComponentDetail
              title="TemplateComponent"
              description="Component template description"
              tabContent={{
                composition: <CompositionTree items={templateComposition} defaultExpandedKeys={templateExpandedKeys} />,
                "public-api": <ExplorerTable {...templateTables["public-api"]} />,
                dependencies: <ExplorerTable {...templateTables.dependencies} />,
                "used-by": <ExplorerTable {...templateTables["used-by"]} />,
                "used-in-routes": <ExplorerTable {...templateTables["used-in-routes"]} />,
              }}
              breadcrumb={
                <Breadcrumbs aria-label="Breadcrumb">
                  <Breadcrumb href={views.component}>Component</Breadcrumb>
                  <Breadcrumb>Template</Breadcrumb>
                </Breadcrumbs>
              }
            />
          ) : selectedComponent ? (
            <LoginExplorerDetail record={selectedComponent} />
          ) : isLoginRoute ? (
            <LoginRouteDetail />
          ) : (
            <>
              <PageHeader
                title={title}
                breadcrumb={
                  <Breadcrumbs aria-label="Breadcrumb">
                    <Breadcrumb href="/explorer">Explorer</Breadcrumb>
                    <Breadcrumb>{nameLabel}</Breadcrumb>
                  </Breadcrumbs>
                }
              />
              <MetricCards items={labels.map(label => ({ label, value: items.filter(item => item.classification === label).length, icon: isComponent ? <Folder /> : <File /> }))} />
              <InventoryTable title={`All ${title}`} nameLabel={nameLabel} classificationLabel={isComponent ? "Category" : "Status"} emptyMessage={isComponent ? "No components indexed" : "No routes indexed"} items={items} />
            </>
          )}
        </div>
    </Layout>
  );
}
