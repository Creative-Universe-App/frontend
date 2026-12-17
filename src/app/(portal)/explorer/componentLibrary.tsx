import type { ReactElement } from "react";
import { NavigationItem } from "@/components/AppSideNav";
import File from "@react-spectrum/s2/icons/File";
import Folder from "@react-spectrum/s2/icons/Folder";
import { loginComponents } from "./login.data";

type ComponentRecord = (typeof loginComponents)[number];

interface LibraryNode {
  key: string;
  label: string;
  componentId?: string;
  children: Map<string, LibraryNode>;
}

export const categories = ["Foundation", "Shared", "Navigation", "Features"] as const;
export const componentHref = (id: string) => `/explorer?view=component&item=${id}`;

function componentPath({ owner, name }: ComponentRecord) {
  return owner === name ? [name] : [...owner.split("/"), name];
}

const categoryKey = (category: string) => category.toLowerCase();

function buildCategory(category: (typeof categories)[number]) {
  const root: LibraryNode = { key: categoryKey(category), label: category, children: new Map() };

  for (const component of loginComponents.filter(item => item.category === category)) {
    let parent = root;
    for (const label of componentPath(component)) {
      let child = parent.children.get(label);
      if (!child) {
        child = { key: `${parent.key}/${label}`, label, children: new Map() };
        parent.children.set(label, child);
      }
      parent = child;
    }
    parent.componentId = component.id;
  }

  return root;
}

const library = categories.map(buildCategory);

export function componentExpandedKeys(selected?: ComponentRecord) {
  const keys = library.filter(node => node.children.size > 0).map(node => node.key);
  if (selected) {
    let key = categoryKey(selected.category);
    for (const label of componentPath(selected).slice(0, -1)) {
      key += `/${label}`;
      keys.push(key);
    }
  }
  return keys;
}

function renderNode(node: LibraryNode): ReactElement {
  return (
    <NavigationItem
      key={node.key}
      id={node.key}
      label={node.label}
      href={node.componentId ? componentHref(node.componentId) : undefined}
      icon={node.componentId ? <File /> : <Folder />}
      hasChildItems={node.children.size > 0}
    >
      {Array.from(node.children.values(), renderNode)}
    </NavigationItem>
  );
}

export function ComponentLibrary() {
  return <>{library.map(renderNode)}</>;
}
