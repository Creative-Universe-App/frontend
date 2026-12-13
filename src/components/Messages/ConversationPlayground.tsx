"use client";

import { useState, useSyncExternalStore } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { DialogContainer } from "@react-spectrum/s2/Dialog";
import ConversationFilters from "./ConversationList/ConversationFilters";
import ConversationList from "./ConversationList/ConversationList";
import MessageItem from "./MessageItem";
import { MessageActions, MessageActionMenu } from "./MessageActions";
import type { ConversationAction } from "./messages.types";
import ComposeDialog from "./ConversationList/ComposeDialog";
import { initialConversations } from "./messages.data";

function subscribeDesktop(listener: () => void) {
  const media = window.matchMedia("(min-width: 48rem)");
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}
function getDesktop() { return window.matchMedia("(min-width: 48rem)").matches; }
function getServerDesktop() { return false; }

export function ConversationFiltersPreview() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  return <ConversationFilters query={query} onQueryChange={setQuery} selectedFilter={filter} onFilterChange={setFilter} />;
}

export function ConversationListPreview() {
  const [items, setItems] = useState(initialConversations.filter(item => !item.isArchived).slice(0, 2));
  const [activeId, setActiveId] = useState<string>();
  const [openSwipeId, setOpenSwipeId] = useState<string | null>(null);
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktop, getServerDesktop);
  return <ConversationList items={items} activeId={activeId} isDesktop={isDesktop} openSwipeId={openSwipeId} onOpenChange={(id, open) => setOpenSwipeId(open ? id : null)} onOpen={setActiveId} onAction={(action, item) => setItems(current => action === "delete" || action === "archive" ? current.filter(value => value.id !== item.id) : current.map(value => value.id === item.id ? { ...value, isPinned: !value.isPinned } : value))} emptyMessage="No conversations found." />;
}

export function ComposeDialogPreview() {
  const [open, setOpen] = useState(false);
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktop, getServerDesktop);
  return <><Button variant="secondary" onPress={() => setOpen(true)}>New message</Button><DialogContainer onDismiss={() => setOpen(false)}>{open && <ComposeDialog mode="message" isDesktop={isDesktop} onDismiss={() => setOpen(false)} onChoosePerson={() => setOpen(false)} onCreateGroup={() => setOpen(false)} />}</DialogContainer></>;
}

export function MessageItemPreview() {
  const [selected, setSelected] = useState(false);
  const item = initialConversations.find(conversation => !conversation.isArchived);
  if (!item) return null;
  return <MessageItem item={item} density="compact" showPin isSelected={selected} onOpen={() => setSelected(value => !value)} />;
}

function MessageActionsExample({ menu = false }: { menu?: boolean }) {
  const [item, setItem] = useState(() => initialConversations.find(conversation => !conversation.isArchived));
  const [feedback, setFeedback] = useState("");
  if (!item) return null;
  function handleAction(action: ConversationAction) {
    if (!item) return;
    if (action === "pin") setItem({ ...item, isPinned: !item.isPinned });
    if (action === "archive") setItem({ ...item, isArchived: !item.isArchived });
    setFeedback(action === "delete" ? "Delete dipilih dalam preview." : `${action} dipilih dalam preview.`);
  }
  return (
    <div>
      <div className="flex min-h-16 items-stretch">
        {menu ? <MessageActionMenu item={item} onAction={handleAction} /> : <MessageActions item={item} onAction={handleAction} />}
      </div>
      <span role="status" className="sr-only">{feedback}</span>
    </div>
  );
}

export function MessageActionsPreview() { return <MessageActionsExample />; }
export function MessageActionMenuPreview() { return <MessageActionsExample menu />; }
