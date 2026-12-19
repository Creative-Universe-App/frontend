"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { loadNotifications, updateNotification } from "./notifications.api";
import { initialNotifications } from "./notifications.data";
import type { Notification } from "./notifications.types";

interface NotificationsState {
  items: Notification[];
  unreadCount: number;
  isLoading?: boolean;
  failed?: boolean;
  loadMore?: () => void;
  retry?: () => void;
  refresh?: () => void;
  toggleRead: (id: string) => void;
  dismiss: (id: string) => void;
}

const NotificationsContext = createContext<NotificationsState | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState(initialNotifications);
  const toggleRead = useCallback((id: string) => {
    setItems(current => current.map(item => item.id === id ? { ...item, isRead: !item.isRead } : item));
  }, []);
  const dismiss = useCallback((id: string) => {
    setItems(current => current.filter(item => item.id !== id));
  }, []);
  const value = useMemo(() => ({ items, unreadCount: items.filter(item => !item.isRead).length, toggleRead, dismiss }), [items, toggleRead, dismiss]);
  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function PortalNotificationsProvider({ children }: { children: ReactNode }) {
  const { sessionStatus } = usePrototypeRole();
  const authenticated = sessionStatus === "authenticated";
  const [feed, setFeed] = useState<Awaited<ReturnType<typeof loadNotifications>>>();
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const active = useRef<AbortController | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (!authenticated) return;
    const controller = new AbortController();
    active.current = controller;
    void loadNotifications(1, controller.signal).then(result => {
      if (!controller.signal.aborted) setFeed(result);
    }).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => {
      controller.abort();
      active.current = null;
      busy.current = false;
    };
  }, [authenticated, attempt]);

  function retry() {
    setFailed(false);
    setAttempt(value => value + 1);
  }

  async function refresh() {
    const controller = active.current;
    if (!controller || !feed || busy.current) return;
    busy.current = true;
    try {
      const next = await loadNotifications(1, controller.signal);
      if (!controller.signal.aborted) {
        setFeed(next);
        setFailed(false);
      }
    } catch {
      if (!controller.signal.aborted) setFailed(true);
    } finally {
      if (!controller.signal.aborted) busy.current = false;
    }
  }

  async function loadMore() {
    const controller = active.current;
    if (!controller || !feed?.hasMore || busy.current) return;
    busy.current = true;
    setLoading(true);
    setFailed(false);
    try {
      const next = await loadNotifications(feed.page + 1, controller.signal);
      if (!controller.signal.aborted) {
        const seen = new Set(feed.items.map(item => item.id));
        setFeed({ ...next, items: [...feed.items, ...next.items.filter(item => !seen.has(item.id))] });
      }
    } catch {
      if (!controller.signal.aborted) setFailed(true);
    } finally {
      if (!controller.signal.aborted) {
        busy.current = false;
        setLoading(false);
      }
    }
  }

  async function mutate(id: string, action: "read" | "dismiss") {
    const controller = active.current;
    const item = feed?.items.find(entry => entry.id === id);
    if (!controller || !feed || !item || busy.current) return;
    busy.current = true;
    setFailed(false);
    try {
      await updateNotification(id, action, !item.isRead, controller.signal);
      if (controller.signal.aborted) return;
      if (action === "dismiss") {
        // Dismiss shifts offset pagination, so restart from page one.
        const next = await loadNotifications(1, controller.signal);
        if (!controller.signal.aborted) setFeed(next);
      } else {
        setFeed({
          ...feed,
          unreadCount: Math.max(0, feed.unreadCount + (item.isRead ? 1 : -1)),
          items: feed.items.map(entry => entry.id === id ? { ...entry, isRead: !item.isRead } : entry),
        });
      }
    } catch {
      if (!controller.signal.aborted) setFailed(true);
    } finally {
      if (!controller.signal.aborted) busy.current = false;
    }
  }

  return (
    <NotificationsContext.Provider value={{
      items: authenticated ? feed?.items ?? [] : [],
      unreadCount: authenticated ? feed?.unreadCount ?? 0 : 0,
      isLoading: (!feed && !failed) || loading,
      failed,
      loadMore: feed?.hasMore ? () => void loadMore() : undefined,
      retry,
      refresh: () => void refresh(),
      toggleRead: id => void mutate(id, "read"),
      dismiss: id => void mutate(id, "dismiss"),
    }}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const value = useContext(NotificationsContext);
  if (!value) throw new Error("NotificationsProvider is required");
  return value;
}
