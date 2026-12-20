"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { usePortalProfile } from "@/components/Account/AccountData";
import { loadThread } from "../messages.api";
import { useMessages } from "../messages.state";
import type { ThreadMessage } from "../messages.types";
import MessageThread from "./MessageThread";

export default function LiveMessageThread(props: ComponentProps<typeof MessageThread>) {
  const { conversation } = props;
  const { id, name, isRead } = conversation;
  const actorId = usePortalProfile()?.profile.id;
  const { markLoaded } = useMessages();
  const [messages, setMessages] = useState<ThreadMessage[]>();
  const [page, setPage] = useState(1);
  const [hasEarlier, setHasEarlier] = useState(false);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const controllerRef = useRef<AbortController | null>(null);
  const loadingEarlier = useRef(false);
  const markedThrough = useRef<string | null>(null);

  useEffect(() => {
    if (actorId === undefined) return;
    const controller = new AbortController();
    controllerRef.current = controller;
    void loadThread(id, name, actorId, 1, controller.signal).then(result => {
      if (controller.signal.aborted) return;
      setMessages(result.items);
      setPage(1);
      setHasEarlier(result.hasMore);
    }).catch(() => {
      if (!controller.signal.aborted) setError(true);
    });
    return () => controller.abort();
  }, [actorId, id, name, attempt]);

  useEffect(() => {
    const latest = messages?.at(-1)?.id;
    const controller = controllerRef.current;
    if (isRead || !latest || !markLoaded || !controller || markedThrough.current === latest) return;
    markedThrough.current = latest;
    void markLoaded(id, latest, controller.signal).catch(() => {
      if (!controller.signal.aborted) setError(true);
      if (markedThrough.current === latest) markedThrough.current = null;
    });
  }, [id, isRead, messages, markLoaded]);

  async function loadEarlier() {
    const controller = controllerRef.current;
    if (actorId === undefined || !controller || loadingEarlier.current) return;
    loadingEarlier.current = true;
    setError(false);
    try {
      const result = await loadThread(id, name, actorId, page + 1, controller.signal);
      if (controller.signal.aborted) return;
      setMessages(current => {
        const known = new Set(current?.map(message => message.id));
        return [...result.items.filter(message => !known.has(message.id)), ...(current ?? [])];
      });
      setPage(page + 1);
      setHasEarlier(result.hasMore);
    } catch {
      if (!controller.signal.aborted) setError(true);
    } finally {
      loadingEarlier.current = false;
    }
  }

  function refresh() {
    setError(false);
    setAttempt(value => value + 1);
  }

  return <MessageThread {...props}
    conversation={{ ...conversation, messages: messages ?? [] }}
    loading={!messages && !error}
    failed={error}
    onRetry={refresh}
    onLoadEarlier={hasEarlier ? () => void loadEarlier() : undefined}
    onSend={async (...args) => {
      await props.onSend(...args);
      refresh();
    }}
  />;
}
