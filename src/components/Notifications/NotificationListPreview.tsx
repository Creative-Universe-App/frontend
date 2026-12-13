"use client";

import NotificationList from "./NotificationList";
import { NotificationsProvider, useNotifications } from "./notifications.state";

function PreviewList() {
  const { items, toggleRead, dismiss } = useNotifications();
  return <NotificationList items={items} onToggleRead={toggleRead} onDismiss={dismiss} isPreview={false} />;
}

export default function NotificationListPreview() {
  return <NotificationsProvider><PreviewList /></NotificationsProvider>;
}
