"use client";

import { useSyncExternalStore } from "react";
import NotificationGroup from "./NotificationGroup";
import { NotificationsProvider, useNotifications } from "./notifications.state";
import "./NotificationList.css";

const mobileQuery = "(width < 768px)";
function subscribeMobile(listener: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}
function getMobile() { return window.matchMedia(mobileQuery).matches; }
function getServerMobile() { return false; }

function PreviewGroup() {
  const { items, toggleRead, dismiss } = useNotifications();
  const isCompact = useSyncExternalStore(subscribeMobile, getMobile, getServerMobile);
  return <div className="notification-list notification-list-flush"><NotificationGroup title="Today" items={items.filter(item => item.group === "Today")} isPreview={false} isCompact={isCompact} onToggleRead={toggleRead} onDismiss={dismiss} /></div>;
}

export default function NotificationGroupPreview() {
  return <NotificationsProvider><PreviewGroup /></NotificationsProvider>;
}
