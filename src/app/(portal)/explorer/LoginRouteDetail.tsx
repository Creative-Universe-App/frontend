import { Breadcrumbs, Breadcrumb } from "@react-spectrum/s2/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { Tabs, TabList, Tab, TabPanel } from "@react-spectrum/s2/Tabs";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import CompositionTree from "./CompositionTree";
import ExplorerTable from "./ExplorerTable";
import { loginComponents, loginComposition, loginOrganization, expandedKeys } from "./login.data";

const tabs = [
  { id: "composition", label: "Composition" },
  { id: "components", label: "Components" },
  { id: "organization", label: "Organization" },
] as const;

export default function LoginRouteDetail() {
  return (
    <>
      <PageHeader
        title="/login"
        subtitle="Organized · Static composition review of the sign-in prototype."
        breadcrumb={<Breadcrumbs aria-label="Breadcrumb"><Breadcrumb href="/explorer?view=route">Route</Breadcrumb><Breadcrumb>/login</Breadcrumb></Breadcrumbs>}
      />
      <Tabs aria-label="Route documentation" defaultSelectedKey="composition" styles={style({ width: "full", maxWidth: "full", minWidth: 0 })}>
        <div className="min-w-0 overflow-x-auto">
          <TabList>{tabs.map(tab => <Tab key={tab.id} id={tab.id}>{tab.label}</Tab>)}</TabList>
        </div>
        <TabPanel id="composition">
          <div className="min-w-0 pt-4"><CompositionTree items={loginComposition} defaultExpandedKeys={expandedKeys(loginComposition)} title="Route structure" description="Actual rendered app-owned component hierarchy for /login, including conditional dialogs." /></div>
        </TabPanel>
        <TabPanel id="components">
          <div className="min-w-0 pt-4">
            <ExplorerTable headingId="login-components" title="Components" description="App-owned components in the /login route tree. Global providers and native controls are excluded." columns={[{id:"name",label:"Component"},{id:"category",label:"Category"},{id:"owner",label:"Owner"}]} rows={loginComponents.map(item=>({id:item.id,cells:{name:item.name,category:item.category,owner:item.owner}}))} emptyMessage="No components indexed" />
          </div>
        </TabPanel>
        <TabPanel id="organization">
          <div className="min-w-0 pt-4"><ExplorerTable {...loginOrganization} /></div>
        </TabPanel>
      </Tabs>
    </>
  );
}
