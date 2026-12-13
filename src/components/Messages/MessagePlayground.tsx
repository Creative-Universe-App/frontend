"use client";

import { useState, useSyncExternalStore } from "react";
import SwipeableMessageItem from "./ConversationList/SwipeableMessageItem";
import MessageList from "./MessageList";
import MessageEmptyState from "./MessageEmptyState";
import MessageMenu from "./MessageMenu";
import { MessagesProvider } from "./messages.state";
import { initialConversations } from "./messages.data";
import type { ConversationAction } from "./messages.types";

const desktopQuery = "(min-width: 48rem)";
function subscribeDesktop(listener: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}
function getDesktop() { return window.matchMedia(desktopQuery).matches; }
function getServerDesktop() { return false; }

export function SwipeableMessageItemPreview() {
  const [item, setItem] = useState(() => initialConversations[0]);
  const [isOpen, setOpen] = useState(false);
  const [isSelected, setSelected] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktop, getServerDesktop);
  function onAction(action: ConversationAction) {
    if (action === "delete") setDismissed(true);
    else if (action === "pin") setItem(current => ({ ...current, isPinned: !current.isPinned }));
    else setItem(current => ({ ...current, isArchived: !current.isArchived }));
  }
  return dismissed ? <span>Percakapan dihapus dari preview.</span> : <SwipeableMessageItem item={item} isSelected={isSelected} isDesktop={isDesktop} isOpen={isOpen} onOpenChange={(_, open) => setOpen(open)} onOpen={() => setSelected(value => !value)} onAction={onAction} />;
}

export function MessageListPreview() {
  const [selectedId, setSelectedId] = useState("");
  return <><MessageList items={initialConversations.slice(0, 2)} onOpen={setSelectedId} isGroupedPreview /><span className="sr-only" role="status">{selectedId && `Percakapan ${selectedId} dipilih.`}</span></>;
}

export function MessageEmptyStatePreview() { return <MessageEmptyState />; }
export function MessageMenuPreview() { return <MessagesProvider><MessageMenu /></MessagesProvider>; }
