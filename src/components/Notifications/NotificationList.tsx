import { useMemo, useSyncExternalStore } from "react";
import NotificationGroup from "./NotificationGroup";
import NotificationEmptyState from "./NotificationEmptyState";
import type { Notification } from "./notifications.types";
import "./NotificationList.css";

interface NotificationListProps {
  items: Notification[];
  isPreview?: boolean;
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

export default function NotificationList({items, onToggleRead, onDismiss, isPreview = true}: NotificationListProps) {
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);
  const isCompact = isPreview || isMobile;
  const groups = useMemo(() => (["Today", "Earlier"] as const)
    .map(title => ({ title, items: items.filter(item => item.group === title) }))
    .filter(group => group.items.length > 0), [items]);

  return (
    <div className={isPreview ? previewList : fullList}>
      {groups.length === 0 ? <NotificationEmptyState message={isPreview ? "No unread notifications." : undefined} /> : groups.map(group => (
        <NotificationGroup key={group.title} title={group.title}
          items={group.items} isPreview={isPreview} isCompact={isCompact}
          onToggleRead={onToggleRead} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
