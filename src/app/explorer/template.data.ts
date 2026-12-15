import type { CompositionNode } from "./CompositionTree";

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
