import type { CompositionNode } from "./CompositionTree";
import type { ExplorerTableProps } from "./ExplorerTable";

// Illustrative fixture, not an indexed component or source analysis.
export const templateComposition: readonly CompositionNode[] = [
  {
    id: "template",
    label: "TemplateComponent",
    kind: "component",
    children: [
      {
        id: "header",
        label: "Header",
        kind: "component",
        children: [
          { id: "title", label: "Title", kind: "slot" },
          { id: "description", label: "Description", kind: "slot" },
        ],
      },
      {
        id: "content",
        label: "Content",
        kind: "component",
        children: [{ id: "children", label: "Children", kind: "slot" }],
      },
      { id: "footer", label: "Footer", kind: "component" },
    ],
  },
];

export const templateExpandedKeys = ["template", "header", "content"] as const;

export const templateTables: Record<"public-api" | "dependencies" | "used-by" | "used-in-routes", ExplorerTableProps> = {
  "public-api": {
    headingId: "public-api-heading",
    title: "Props",
    description: "Component properties and supported values.",
    columns: [
      { id: "prop", label: "Prop" },
      { id: "type", label: "Type" },
      { id: "required", label: "Required" },
      { id: "default", label: "Default" },
    ],
    rows: [
      { id: "title", cells: { prop: "title", type: "string", required: "Yes", default: "None" } },
      { id: "description", cells: { prop: "description", type: "string", required: "No", default: "None" } },
      { id: "children", cells: { prop: "children", type: "ReactNode", required: "No", default: "None" } },
    ],
    emptyMessage: "No props documented",
  },
  dependencies: {
    headingId: "dependencies-heading",
    title: "Dependencies",
    description: "Components imported and used by TemplateComponent.",
    columns: [
      { id: "name", label: "Dependency" },
      { id: "source", label: "Source" },
      { id: "type", label: "Type" },
    ],
    rows: [
      { id: "header", cells: { name: "Header", source: "Template", type: "Internal" } },
      { id: "content", cells: { name: "Content", source: "Template", type: "Internal" } },
      { id: "footer", cells: { name: "Footer", source: "Template", type: "Internal" } },
    ],
    emptyMessage: "No dependencies documented",
  },
  "used-by": {
    headingId: "used-by-heading",
    title: "Component references",
    description: "Other components that directly use TemplateComponent.",
    columns: [
      { id: "name", label: "Component" },
      { id: "category", label: "Category" },
    ],
    rows: [
      { id: "example-parent", cells: { name: "ExampleParent", category: "Features" } },
    ],
    emptyMessage: "No component references",
  },
  "used-in-routes": {
    headingId: "used-in-routes-heading",
    title: "Route references",
    description: "Routes that render TemplateComponent directly or indirectly.",
    columns: [
      { id: "route", label: "Route" },
      { id: "through", label: "Through" },
    ],
    rows: [
      { id: "example-route", cells: { route: "/example", through: "ExampleParent" } },
    ],
    emptyMessage: "No route references",
  },
};
