import { Breadcrumbs, Breadcrumb } from "@react-spectrum/s2/Breadcrumbs";
import { LoginFormPreview } from "@/components/Login";
import { Artwork, FormHeader, Panel } from "@/components/Auth";
import ComponentDetail from "./ComponentDetail";
import CompositionTree from "./CompositionTree";
import ExplorerTable from "./ExplorerTable";
import { loginComponents, expandedKeys, componentTables } from "./login.data";

type Record = (typeof loginComponents)[number];

function ComponentPreview({ id }: { id: string }) {
  switch (id) {
    case "login":
      return <iframe title="Login route preview" src="/login" className="h-[520px] w-full min-w-0 border-0" />;
    case "login-form":
    case "login-username-step":
    case "login-password-step":
    case "login-support":
    case "login-support-form":
      return <div className="w-full min-w-0"><p className="mb-3 text-sm">Contextual preview: Login form</p><LoginFormPreview /></div>;
    case "auth-form-header":
      return <FormHeader headingId="preview-auth-header" title="Sign in" description="Use your PastiSukses account." spacing="compact" />;
    case "auth-panel":
      return <Panel labelledBy="preview-panel-heading" wrapped><p id="preview-panel-heading">Panel content</p></Panel>;
    case "auth-artwork":
      return <div className="w-full max-w-[400px]"><p className="lg:hidden">Artwork is hidden below the desktop breakpoint.</p><Artwork /></div>;
    default:
      return <p className="text-center text-sm">Rendered in context on /login. An isolated preview is not available for this component.</p>;
  }
}

export default function LoginExplorerDetail({ record }: { record: Record }) {
  const tables = componentTables(record);
  return (
    <ComponentDetail
      key={record.id}
      title={record.name}
      description={record.description}
      breadcrumb={
        <Breadcrumbs aria-label="Breadcrumb">
          <Breadcrumb href="/explorer?view=component">Component</Breadcrumb>
          <Breadcrumb>{record.category}</Breadcrumb>
          <Breadcrumb>{record.owner}</Breadcrumb>
        </Breadcrumbs>
      }
      preview={<ComponentPreview id={record.id} />}
      tabContent={{
        composition: <CompositionTree items={[record.composition]} defaultExpandedKeys={expandedKeys([record.composition])} />,
        "public-api": <ExplorerTable {...tables["public-api"]} />,
        dependencies: <ExplorerTable {...tables.dependencies} />,
        "used-by": <ExplorerTable {...tables["used-by"]} />,
        "used-in-routes": <ExplorerTable {...tables["used-in-routes"]} />,
      }}
    />
  );
}
