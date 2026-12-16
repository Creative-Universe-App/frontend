"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import { ResponsiveDrawer, ViewAllFooter } from "@/components/MobileDrawer";
import { ActionButton, NotificationBadge } from "@react-spectrum/s2/ActionButton";
import { DialogTrigger } from "@react-spectrum/s2/Popover";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import Bell from "@react-spectrum/s2/icons/Bell";
import { useNotifications } from "./notifications.state";
import "./NotificationMenu.css";

const NotificationList = dynamic(() => import("./NotificationList"), {
  ssr: false,
  loading: () => <div role="status" className="p-4">Loading notifications…</div>,
});

interface NotificationMenuProps {
  onPress?: () => void;
}

export default function NotificationMenu({onPress}: NotificationMenuProps) {
  const [isOpen, setOpen] = useState(false);
  const { items, toggleRead, dismiss } = useNotifications();
  const unreadItems = items.filter(item => !item.isRead);
  const unreadCount = unreadItems.length;

  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={open => {
      setOpen(open);
      if (open) onPress?.();
    }}>
      <TooltipTrigger placement="bottom">
        <ActionButton size="M" isQuiet aria-label={`Notifications, ${unreadCount} unread`}>
          <Bell />
          {unreadCount > 0 && <NotificationBadge UNSAFE_className="navbar-badge" />}
        </ActionButton>
        <Tooltip>Notifications</Tooltip>
      </TooltipTrigger>
      <ResponsiveDrawer
        label="Notifications"
        title="Notifications"
        bodyClassName="notification-body"
        footer={<ViewAllFooter href="/notifications" label="View all notifications" onNavigate={() => setOpen(false)} />}
        overlayClassName="notification-overlay"
        modalClassName="notification-drawer"
        dialogClassName="notification-menu notification-content"
      >
        <NotificationList items={unreadItems} onToggleRead={toggleRead} onDismiss={dismiss} />
      </ResponsiveDrawer>
    </DialogTrigger>
  );
}
