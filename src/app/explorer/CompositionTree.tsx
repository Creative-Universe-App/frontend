import { SectionHeader } from "@/components/SectionHeader";
import { TreeView, TreeViewItem, TreeViewItemContent, Collection, Text } from "@react-spectrum/s2/TreeView";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Apps from "@react-spectrum/s2/icons/Apps";
import File from "@react-spectrum/s2/icons/File";
import css from "./Explorer.module.css";

export interface CompositionNode {
  id: string;
  label: string;
  kind: "component" | "slot";
  children?: readonly CompositionNode[];
}

const surface = style({
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: "gray-200",
  borderRadius: "lg",
});

function renderNode(node: CompositionNode) {
  return (
    <TreeViewItem id={node.id} textValue={node.label}>
      <TreeViewItemContent>
        {node.kind === "component" ? <Apps /> : <File />}
        <Text>{node.label}</Text>
      </TreeViewItemContent>
      {node.children && <Collection items={node.children}>{renderNode}</Collection>}
    </TreeViewItem>
  );
}

export default function CompositionTree({ items, defaultExpandedKeys, title = "Component structure", description = "Rendering hierarchy and internal composition." }: {
  items: readonly CompositionNode[];
  defaultExpandedKeys?: readonly string[];
  title?: string;
  description?: string;
}) {
  return (
    <section aria-labelledby="composition-heading" className={`flex w-full min-w-0 max-w-full flex-col gap-3 ${css.composition}`}>
      <SectionHeader
        title={title}
        headingId="composition-heading"
        description={description}
      />
      <div className={surface}>
        <TreeView
          aria-labelledby="composition-heading"
          items={items}
          selectionMode="none"
          defaultExpandedKeys={defaultExpandedKeys}
          styles={style({ width: "full", minWidth: 0, maxWidth: "full" })}
        >
          {renderNode}
        </TreeView>
      </div>
    </section>
  );
}
