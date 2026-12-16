"use client";

import dynamic from "next/dynamic";

import { useState } from "react";
import { ResponsiveDrawer, ViewAllFooter } from "@/components/MobileDrawer";
import { useRouter } from "next/navigation";
import { ActionButton, NotificationBadge } from "@react-spectrum/s2/ActionButton";
import { DialogTrigger } from "@react-spectrum/s2/Popover";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import Email from "@react-spectrum/s2/icons/Email";
import { useMessages } from "./messages.state";

import "./MessageMenu.css";

const MessageList = dynamic(() => import("./MessageList"), {
  ssr: false,
  loading: () => <div role="status" className="p-4">Loading messages…</div>,
});

const PREVIEW_LIMIT = 15;

interface MessageMenuProps {
  onPress?: () => void;
}

export default function MessageMenu({ onPress }: MessageMenuProps) {
  const router = useRouter();
  const { conversations, markRead } = useMessages();
  const [isOpen, setOpen] = useState(false);
  const unreadConversations = conversations.filter(item => !item.isRead);
  const unreadCount = unreadConversations.length;

  function openConversation(id: string) {
    markRead(id);
    setOpen(false);
    router.push(`/messages?conversation=${encodeURIComponent(id)}`);
  }

  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={open => {
      setOpen(open);
      if (open) onPress?.();
    }}>
      <TooltipTrigger placement="bottom">
        <ActionButton size="M" isQuiet aria-label={`Messages, ${unreadCount} unread`}>
          <Email />
          {unreadCount > 0 && <NotificationBadge UNSAFE_className="navbar-badge" />}
        </ActionButton>
        <Tooltip>Messages</Tooltip>
      </TooltipTrigger>
      <ResponsiveDrawer
        label="Messages"
        title="Messages"
        bodyClassName="message-body"
        footer={<ViewAllFooter href="/messages" label="View all messages" onNavigate={() => setOpen(false)} />}
        overlayClassName="message-overlay"
        modalClassName="message-drawer"
        dialogClassName="message-menu message-content"
      >
        <MessageList items={unreadConversations.slice(0, PREVIEW_LIMIT)} onOpen={openConversation} isGroupedPreview />
      </ResponsiveDrawer>
    </DialogTrigger>
  );
}
