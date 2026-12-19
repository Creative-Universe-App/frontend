import { useMemo, useSyncExternalStore } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Skeleton } from "@react-spectrum/s2/Skeleton";
import { Text } from "@react-spectrum/s2/Text";
import NotificationGroup from "./NotificationGroup";
import NotificationEmptyState from "./NotificationEmptyState";
import type { Notification } from "./notifications.types";
import "./NotificationList.css";

interface NotificationListProps {
  items: Notification[];
  isPreview?: boolean;
  isLoading?: boolean;
  failed?: boolean;
  loadMore?: () => void;
  retry?: () => void;
  onToggleRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

const previewList = "notification-list notification-list-preview min-h-0 max-h-[min(400px,calc(100dvh_-_220px))] overflow-y-auto pb-2 md:pb-3";
const fullList = "notification-list notification-list-flush notification-list-page pb-2 md:pb-3";

const mobileQuery = "(width < 768px)";

function subscribeMobile(listener: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getMobileSnapshot() {
  return window.matchMedia(mobileQuery).matches;
}

function getServerSnapshot() {
  return false;
}

export default function NotificationList({items, onToggleRead, onDismiss, isPreview = true, isLoading, failed, loadMore, retry}: NotificationListProps) {
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);
  const isCompact = isPreview || isMobile;
  const groups = useMemo(() => (["Today", "Earlier"] as const)
    .map(title => ({ title, items: items.filter(item => item.group === title) }))
    .filter(group => group.items.length > 0), [items]);

  return (
    <div className={isPreview ? previewList : fullList}>
      {failed && <div className="flex items-center gap-3 p-4" role="alert">
        <span>Could not update notifications.</span>
        {retry && <Button variant="secondary" onPress={retry}>Try again</Button>}
      </div>}
      {groups.length === 0 && isLoading && <div className="p-4" role="status">
        <span className="sr-only">Loading notifications</span>
        <Skeleton isLoading><Text aria-hidden="true">Loading your notifications</Text></Skeleton>
      </div>}
      {groups.length === 0 && !isLoading && !failed && <NotificationEmptyState message={isPreview ? "No unread notifications." : undefined} />}
      {groups.map(group => (
        <NotificationGroup key={group.title} title={group.title}
          items={group.items} isPreview={isPreview} isCompact={isCompact}
          onToggleRead={onToggleRead} onDismiss={onDismiss} />
      ))}
      {loadMore && <div className="p-4"><Button variant="secondary" isPending={isLoading} onPress={loadMore}>Load more</Button></div>}
    </div>
  );
}
