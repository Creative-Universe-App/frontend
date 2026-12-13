"use client";

import { useState, useSyncExternalStore } from "react";
import NotificationItem from "./NotificationItem";
import NotificationActions from "./NotificationActions";
import NotificationPreview from "./NotificationPreview";
import NotificationMenu from "./NotificationMenu";
import { initialNotifications } from "./notifications.data";
import { NotificationsProvider } from "./notifications.state";
import "./NotificationList.css";

const mobileQuery = "(width < 768px)";
function subscribeMobile(listener: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}
function getMobile() { return window.matchMedia(mobileQuery).matches; }
function getServerMobile() { return false; }

export function NotificationItemPreview() {
  const [items, setItems] = useState(initialNotifications);
  const isCompact = useSyncExternalStore(subscribeMobile, getMobile, getServerMobile);
  return <div className="notification-list notification-list-flush">{items.map(item => <NotificationItem key={item.id} item={item} useReferenceAssets={false} isCompact={isCompact} onToggleRead={id => setItems(current => current.map(value => value.id === id ? { ...value, isRead: !value.isRead } : value))} onDismiss={id => setItems(current => current.filter(value => value.id !== id))} />)}</div>;
}

export function NotificationActionsPreview() {
  const [isRead, setRead] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const isCompact = useSyncExternalStore(subscribeMobile, getMobile, getServerMobile);
  return dismissed ? <span>Notifikasi dihapus dari preview.</span> : <NotificationActions name="Creative Team" isRead={isRead} isCompact={isCompact} size={isCompact ? "S" : "M"} onToggleRead={() => setRead(value => !value)} onDismiss={() => setDismissed(true)} />;
}

export function NotificationProjectPreview() {
  const project = initialNotifications.find(item => item.project)?.project;
  const isCompact = useSyncExternalStore(subscribeMobile, getMobile, getServerMobile);
  return project ? <NotificationPreview project={project} isCompact={isCompact} /> : null;
}

export function NotificationMenuPreview() {
  return <NotificationsProvider><NotificationMenu /></NotificationsProvider>;
}
