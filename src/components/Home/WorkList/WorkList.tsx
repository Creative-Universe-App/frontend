import { Button } from "@react-spectrum/s2/Button";
import { Dialog, DialogTrigger, Heading, Content } from "@react-spectrum/s2/Dialog";
import { CompactSection } from "@/components/SectionHeader";
import type { WorkspaceItem } from "../workspace.types";
import WorkItem from "./WorkItem";

interface WorkListProps {
  id: string;
  title: string;
  items: readonly WorkspaceItem[];
  previewLimit: number;
  viewAllLabel: string;
}

function WorkRows({ items }: { items: readonly WorkspaceItem[] }) {
  return (
    <ul className="m-0 list-none p-0">
      {items.map(item => <WorkItem key={item.id} item={item} />)}
    </ul>
  );
}

export default function WorkList({ id, title, items, previewLimit, viewAllLabel }: WorkListProps) {
  if (!items.length) return null;
  const hasMore = items.length > previewLimit;

  return (
    <CompactSection headingId={id} title={title}>
      <WorkRows items={items.slice(0, previewLimit)} />
      {hasMore && (
        <div className="self-end">
          <DialogTrigger>
            <Button size="S" variant="secondary">{viewAllLabel}</Button>
            <Dialog size="M" isDismissible>
              <Heading slot="title">{title}</Heading>
              <Content><WorkRows items={items} /></Content>
            </Dialog>
          </DialogTrigger>
        </div>
      )}
    </CompactSection>
  );
}
