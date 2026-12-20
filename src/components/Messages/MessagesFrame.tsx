"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AppShell } from "@/components/Layout";
import MessagesPage from "./MessagesPage";
import { useConversationContent } from "./ConversationList/useConversationContent";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import LiveMessageThread from "./Thread/LiveMessageThread";
import MessageThread from "./Thread/MessageThread";
import { useMessages } from "./messages.state";
import type { ConversationAction, Conversation, MessageAttachment, MessagePerson } from "./messages.types";
import { createDirectDraft, messagePeople } from "./messages.data";

const DESKTOP_QUERY = "(min-width: 48rem)";

function subscribeToDesktop(onChange: () => void) {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

const focusedFrame = "flex min-h-0 w-full flex-1 flex-col overflow-hidden max-md:fixed max-md:inset-x-0 max-md:top-0 max-md:h-dvh";
const listShell = "h-dvh max-h-dvh overflow-hidden";

export default function MessagesFrame() {
  const router = useRouter();
  const params = useSearchParams();
  const {
    conversations, archivedConversations, markRead, sendMessage, editMessage, togglePin, setArchived,
    deleteConversation, createDirectConversation, createGroupConversation,
    live, loading, loadError, refreshInbox, canCompose, openDirect,
  } = useMessages();
  const allConversations = useMemo(() => [...conversations, ...archivedConversations], [conversations, archivedConversations]);
  const recipient = !live ? messagePeople.find(person => person.id === params.get("recipient")) : undefined;
  const selected = allConversations.find(item => item.id === params.get("conversation"))
    ?? (recipient ? allConversations.find(item => item.id === recipient.id && !item.isGroup) ?? createDirectDraft(recipient) : undefined);
  const isDirectDraft = Boolean(recipient && selected && !allConversations.some(item => item.id === selected.id));
  const selectedId = selected?.id;
  const active = selected ?? conversations[0];
  const activeId = active?.id;
  const isDesktop = useSyncExternalStore(subscribeToDesktop, getDesktopSnapshot, getServerSnapshot);

  const isMobileThread = Boolean(selected) && !isDesktop;
  const showThread = isDesktop || Boolean(selected);
  const mobileFrame = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const frame = mobileFrame.current;
    if (!isMobileThread || !frame) return;

    const viewport = window.visualViewport;
    let animationFrame = 0;

    function syncViewport() {
      if (!frame) return;
      // Leave pinch zoom under browser control.
      if (viewport && Math.abs(viewport.scale - 1) > 0.01) {
        frame.style.removeProperty("height");
        frame.style.removeProperty("top");
        return;
      }
      if (window.matchMedia(DESKTOP_QUERY).matches) {
        frame.style.removeProperty("height");
        frame.style.removeProperty("top");
        return;
      }
      const height = viewport?.height ?? window.innerHeight;
      if (height <= 0) return;
      frame.style.height = `${height}px`;
      frame.style.top = `${viewport?.offsetTop ?? 0}px`;
    }

    function scheduleSync() {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(syncViewport);
    }

    syncViewport();
    viewport?.addEventListener("resize", scheduleSync);
    viewport?.addEventListener("scroll", scheduleSync);
    window.addEventListener("resize", scheduleSync);

    return () => {
      cancelAnimationFrame(animationFrame);
      viewport?.removeEventListener("resize", scheduleSync);
      viewport?.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      frame.style.removeProperty("height");
      frame.style.removeProperty("top");
    };
  }, [isMobileThread]);

  const listPanel = useRef<HTMLDivElement>(null);
  const threadPanel = useRef<HTMLElement>(null);
  const listHeading = useRef<HTMLHeadingElement>(null);
  const threadHeading = useRef<HTMLHeadingElement>(null);
  const previousSelectedId = useRef<string | undefined>(undefined);
  const previousDesktop = useRef(isDesktop);
  const lastFocused = useRef<HTMLElement | null>(null);
  const lastFocusWasInThread = useRef(false);

  const focusThread = useCallback(() => {
    threadHeading.current?.focus({ preventScroll: true });
  }, []);

  const restoreListFocus = useCallback((id?: string) => {
    const rows = listPanel.current?.querySelectorAll<HTMLElement>("[data-conversation-id]");
    const row = Array.from(rows ?? []).find(node =>
      node.dataset.conversationId === id && node.getClientRects().length > 0
    );
    // An unread conversation can disappear from the active filter when opened.
    (row ?? listHeading.current)?.focus();
  }, []);

  useEffect(() => {
    const previous = previousSelectedId.current;
    if (selectedId === previous) return;

    const frame = requestAnimationFrame(() => {
      previousSelectedId.current = selectedId;
      if (selectedId) focusThread();
      else restoreListFocus(previous);
    });
    return () => cancelAnimationFrame(frame);
  }, [selectedId, focusThread, restoreListFocus]);

  useEffect(() => {
    function rememberFocus(event: FocusEvent) {
      if (event.target instanceof HTMLElement) {
        lastFocused.current = event.target;
        lastFocusWasInThread.current = Boolean(threadPanel.current?.contains(event.target));
      }
    }
    document.addEventListener("focusin", rememberFocus);
    return () => document.removeEventListener("focusin", rememberFocus);
  }, []);

  useEffect(() => {
    if (previousDesktop.current === isDesktop) return;
    previousDesktop.current = isDesktop;

    const focused = document.activeElement === document.body
      ? lastFocused.current
      : document.activeElement;

    if (!(focused instanceof HTMLElement) || focused.getClientRects().length > 0) return;

    if (listPanel.current?.contains(focused) && selectedId) {
      focusThread();
    } else if (threadPanel.current?.contains(focused) || (!focused.isConnected && lastFocusWasInThread.current)) {
      if (isDesktop || selectedId) focusThread();
      else restoreListFocus(activeId);
    } else if (!isDesktop && selectedId && focused.closest('nav[aria-label="Global navigation"]')) {
      focusThread();
    }
  }, [isDesktop, selectedId, activeId, focusThread, restoreListFocus]);

  const openConversation = useCallback((id: string) => {
    markRead(id);
    if (id === selectedId) {
      focusThread();
      return;
    }
    router.push(`/messages?conversation=${encodeURIComponent(id)}`, { scroll: false });
  }, [markRead, selectedId, focusThread, router]);

  const startDirectMessage = useCallback(async (person: MessagePerson) => {
    if (openDirect) {
      try {
        const id = await openDirect(person);
        openConversation(id);
      } catch (error) {
        ToastQueue.negative(error instanceof Error ? error.message : "Could not start conversation.");
      }
      return;
    }
    const existing = allConversations.find(item => item.id === person.id && !item.isGroup);
    if (existing) {
      openConversation(existing.id);
      return;
    }
    router.push(`/messages?recipient=${encodeURIComponent(person.id)}`, { scroll: false });
  }, [allConversations, openConversation, openDirect, router]);

  const startGroup = useCallback((name: string, memberIds: string[]) => {
    const id = createGroupConversation(name, memberIds);
    if (id) router.push(`/messages?conversation=${encodeURIComponent(id)}`, { scroll: false });
    return Boolean(id);
  }, [createGroupConversation, router]);

  function sendActiveMessage(text: string, attachments: MessageAttachment[] = [], replyToId?: string, sendId?: string) {
    if (isDirectDraft && recipient) {
      createDirectConversation(recipient, text, attachments);
      router.replace(`/messages?conversation=${encodeURIComponent(recipient.id)}`, { scroll: false });
    } else if (active) {
      return sendMessage(active.id, text, attachments, replyToId, sendId);
    }
  }

  const handleConversationAction = useCallback(async (action: ConversationAction, item: Conversation) => {
    if (action === "pin") {
      togglePin(item.id);
      return;
    }
    if (action === "archive") await setArchived(item.id, !item.isArchived);
    else deleteConversation(item.id);

    if (selectedId === item.id) router.replace("/messages", { scroll: false });
    requestAnimationFrame(() => listHeading.current?.focus({ preventScroll: true }));
  }, [togglePin, setArchived, deleteConversation, selectedId, router]);

  const conversationContent = useConversationContent({ items: conversations, archivedItems: archivedConversations, activeId: selectedId ?? (isDesktop ? activeId : undefined), onOpen: openConversation, onAction: handleConversationAction, onStartDirect: startDirectMessage, onCreateGroup: startGroup, isDesktop, headingRef: listHeading, live, loading, loadError, refreshInbox, canCompose });
  const Thread = live ? LiveMessageThread : MessageThread;

  return (
    <AppShell hideNavbarOnMobile={Boolean(selected)} className={listShell}>
      <div ref={mobileFrame} className={selected ? focusedFrame : "contents"}>
        <MessagesPage
          hasSelection={Boolean(selected)}
          listRef={listPanel}
          threadRef={threadPanel}
          list={conversationContent}
          showThread={showThread}
          thread={active ? <Thread key={active.id} conversation={active} headingRef={threadHeading} onBack={() => router.push("/messages", { scroll: false })} onSend={sendActiveMessage} onEdit={(id, text) => editMessage(active.id, id, text)} onAction={(action, item) => { void handleConversationAction(action, item).catch(() => {}); }} isDraft={isDirectDraft} /> : null}
        />
      </div>
    </AppShell>
  );
}
