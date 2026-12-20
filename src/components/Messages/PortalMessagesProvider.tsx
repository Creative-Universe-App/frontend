"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { usePortalProfile } from "@/components/Account/AccountData";
import { MessagesContext } from "./messages.state";
import { archiveConversation, createConversation, loadInbox, markThreadRead, postMessage } from "./messages.api";
import type { Conversation, MessageAttachment, MessagePerson } from "./messages.types";

function noop() {}

export function PortalMessagesProvider({ children }: { children: ReactNode }) {
  const { sessionStatus } = usePrototypeRole();
  const account = usePortalProfile()?.profile;
  const onMessages = usePathname() === "/messages";
  const [inbox, setInbox] = useState<Conversation[]>();
  const [loadError, setLoadError] = useState(false);
  const request = useRef<AbortController | null>(null);

  const refreshInbox = useCallback(async () => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setLoadError(false);
    try {
      const [active, archived] = await Promise.all([loadInbox(false, controller.signal), loadInbox(true, controller.signal)]);
      if (!controller.signal.aborted) setInbox([...active, ...archived]);
    } catch {
      if (!controller.signal.aborted) setLoadError(true);
    }
  }, []);

  useEffect(() => {
    if (sessionStatus !== "authenticated" || !onMessages) return;
    // Let the current authenticated render settle before starting inbox loading.
    const start = window.setTimeout(() => void refreshInbox(), 0);
    function refreshOnReturn() {
      if (document.visibilityState === "visible") void refreshInbox();
    }
    document.addEventListener("visibilitychange", refreshOnReturn);
    return () => {
      window.clearTimeout(start);
      document.removeEventListener("visibilitychange", refreshOnReturn);
      request.current?.abort();
    };
  }, [onMessages, sessionStatus, refreshInbox]);

  async function openDirect(person: MessagePerson) {
    const id = await createConversation(person.id);
    await refreshInbox();
    return id;
  }

  async function sendMessage(id: string, text: string, attachments: MessageAttachment[] = [], _replyToId?: string, sendId = crypto.randomUUID()) {
    await postMessage(id, text, attachments, sendId);
    void refreshInbox();
  }

  const markLoaded = useCallback(async (id: string, messageId: string, signal: AbortSignal) => {
    await markThreadRead(id, messageId, signal);
    if (!signal.aborted) setInbox(current => current?.map(item => item.id === id ? { ...item, isRead: true } : item));
  }, []);

  async function setArchived(id: string, archived: boolean) {
    try {
      await archiveConversation(id, archived);
    } catch (error) {
      ToastQueue.negative(error instanceof Error ? error.message : "Could not update conversation.");
      throw error;
    }
    await refreshInbox();
  }

  const available = sessionStatus === "authenticated" ? inbox ?? [] : [];

  return (
    <MessagesContext.Provider value={{
      conversations: available.filter(item => !item.isArchived),
      archivedConversations: available.filter(item => item.isArchived),
      live: true,
      loading: !inbox && !loadError,
      loadError,
      canCompose: Boolean(account && account.role !== "member" && sessionStatus === "authenticated"),
      refreshInbox: sessionStatus === "authenticated" ? () => void refreshInbox() : undefined,
      openDirect,
      markLoaded,
      markRead: noop,
      sendMessage,
      setArchived,
      editMessage: noop,
      togglePin: noop,
      deleteConversation: noop,
      createDirectConversation: noop,
      createGroupConversation: () => null,
    }}>
      {children}
    </MessagesContext.Provider>
  );
}
