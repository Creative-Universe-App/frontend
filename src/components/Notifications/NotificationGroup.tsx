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
const pageHeading = style({ font: "heading-sm" });

export default function NotificationGroup({title, items, isPreview, isCompact, onToggleRead, onDismiss}: NotificationGroupProps) {
  if (!items.length) return null;
  const content = items.map(item => (
    <NotificationItem key={item.id} item={item} useReferenceAssets={isPreview} isCompact={isCompact} usePageTypography={!isPreview} showReadStatus={!isPreview} onToggleRead={onToggleRead} onDismiss={onDismiss} />
  ));

  if (isPreview && isCompact) {
    return <ListSection title={title}>{content}</ListSection>;
  }

  const GroupHeading = isPreview ? "h3" : "h2";
  return (
    <section aria-label={title}>
      <div className={headingStyle}>
        <GroupHeading className={isPreview ? "segment-heading" : `notification-page-group-heading ${pageHeading}`}>
          {title}
        </GroupHeading>
      </div>
      {content}
    </section>
  );
}
