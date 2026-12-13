import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import ListSection from "@/components/ListSection";
import NotificationItem from "./NotificationItem";
import type { Notification } from "./notifications.types";

interface NotificationGroupProps {
  title: string;
  items: Notification[];
  isPreview: boolean;
  isCompact: boolean;
  onToggleRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

const headingStyle = style({font: "title-xs"});

export default function NotificationGroup({title, items, isPreview, isCompact, onToggleRead, onDismiss}: NotificationGroupProps) {
  if (!items.length) return null;
  const content = items.map(item => (
    <NotificationItem key={item.id} item={item} useReferenceAssets={isPreview} isCompact={isCompact} onToggleRead={onToggleRead} onDismiss={onDismiss} />
  ));

  if (isPreview && isCompact) {
    return <ListSection title={title}>{content}</ListSection>;
  }

  const GroupHeading = isPreview ? "h3" : "h2";
  return (
    <section aria-label={title}>
      <div className={headingStyle}>
        <GroupHeading className="segment-heading">
          {title}
        </GroupHeading>
      </div>
      {content}
    </section>
  );
}
